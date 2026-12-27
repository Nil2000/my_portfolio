import { createHmac } from "node:crypto";
import { Redis } from "@upstash/redis";

const TOTAL_KEY = "visitors";
const SEEN_PREFIX = "visitors:seen:";
const SEEN_TTL_SECONDS = 60 * 60 * 24;

// Matches self-declared automation only; anything can fake a browser UA.
// The lookbehind keeps Cubot phones from being treated as bots.
const BOT =
  /(?<!cu)bot|crawl|spider|slurp|headless|lighthouse|pagespeed|externalhit|bingpreview|pingdom|uptime|curl|wget|python|axios|node-fetch|undici|go-http|okhttp|httpclient/i;

// Marks the visitor as seen and bumps the total in one atomic step, so parallel
// first requests count once and a failure can't mark someone seen but uncounted.
const COUNT_ONCE = `
if redis.call("SET", KEYS[1], "1", "NX", "EX", ARGV[1]) then
  return redis.call("INCR", KEYS[2])
end
return tonumber(redis.call("GET", KEYS[2]) or "0")
`;

export function isBot(userAgent: string | null) {
  return !userAgent || BOT.test(userAgent);
}

function redis() {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return null;
  }
  return Redis.fromEnv();
}

// Keyed hash, so raw IPs are never stored and can't be recovered by hashing
// every possible address. Reusing the Redis token avoids a separate secret;
// rotating it only resets the 24-hour window.
function visitorKey(ip: string, userAgent: string) {
  const hash = createHmac("sha256", process.env.UPSTASH_REDIS_REST_TOKEN!)
    .update(JSON.stringify([ip, userAgent]))
    .digest("hex");
  return `${SEEN_PREFIX}${hash}`;
}

export async function getVisitorCount() {
  const client = redis();
  if (!client) return null;
  const count = await client.get<number>(TOTAL_KEY);
  return count ?? 0;
}

/** Adds the visitor unless the same IP + user agent was seen in the last 24 hours. */
export async function countVisitor(ip: string, userAgent: string) {
  const client = redis();
  if (!client) return null;
  return client.eval<[number], number>(
    COUNT_ONCE,
    [visitorKey(ip, userAgent), TOTAL_KEY],
    [SEEN_TTL_SECONDS],
  );
}
