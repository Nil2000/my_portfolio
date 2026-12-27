import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { countVisitor, getVisitorCount, isBot } from "@/lib/visitors";

const COOKIE = "visited";
const YEAR = 60 * 60 * 24 * 365;

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const jar = await cookies();
  const userAgent = request.headers.get("user-agent");
  // Vercel overwrites this header, so clients can't spoof it there.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();

  const returning = jar.has(COOKIE);
  // Local and preview deployments show the total without adding to it.
  const countable =
    process.env.VERCEL_ENV === "production" && !!ip && !isBot(userAgent);

  const count =
    !returning && countable
      ? await countVisitor(ip, userAgent!)
      : await getVisitorCount();

  const response = NextResponse.json({ count });
  // Re-set on every visit so regular visitors never expire and get recounted.
  if (count !== null && (returning || countable)) {
    response.cookies.set(COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: YEAR,
      path: "/",
    });
  }
  return response;
}
