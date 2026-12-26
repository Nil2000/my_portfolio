import type { ReactNode } from "react";
import { siGithub, siX } from "simple-icons";

// Brand colours are fixed. Marks that are black by brand use currentColor so
// they stay visible in dark mode.
const marks = {
  Mail: {
    viewBox: "52 31 88 88",
    body: (
      <>
        <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
        <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
        <path
          fill="#fbbc04"
          d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"
        />
        <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
        <path
          fill="#c5221f"
          d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"
        />
      </>
    ),
  },
  Calendar: {
    viewBox: "0 0 24 24",
    body: (
      <>
        <rect x="2" y="3.5" width="20" height="19" rx="4" fill="#4285f4" />
        <path fill="#fff" d="M4.5 9.5h15v8a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5z" />
        <path
          stroke="#1a56c4"
          strokeWidth="2.2"
          strokeLinecap="round"
          d="M7.5 2v3.5M16.5 2v3.5"
        />
        <rect x="12.5" y="13" width="4.5" height="4.5" rx="1" fill="#ea4335" />
      </>
    ),
  },
  Github: {
    viewBox: "0 0 24 24",
    body: <path fill="currentColor" d={siGithub.path} />,
  },
  Linkedin: {
    viewBox: "0 0 24 24",
    body: (
      <>
        <rect width="24" height="24" rx="4.5" fill="#0a66c2" />
        <path
          fill="#fff"
          d="M5 9.5h3V19H5zM6.5 4.8a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 9.5h2.9v1.3c.5-.9 1.6-1.6 3-1.6 2.9 0 3.6 1.8 3.6 4.4V19h-3v-4.8c0-1.2-.1-2.5-1.6-2.5s-1.9 1.2-1.9 2.4V19h-3z"
        />
      </>
    ),
  },
  X: {
    viewBox: "0 0 24 24",
    body: (
      <>
        <rect width="24" height="24" rx="4.5" className="fill-foreground" />
        <path
          className="fill-background"
          transform="translate(5 5) scale(.583)"
          d={siX.path}
        />
      </>
    ),
  },
  File: {
    viewBox: "0 0 24 24",
    body: (
      <>
        <path
          fill="#f59e0b"
          d="M6 1h8.5L21 7.5V20a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Z"
        />
        <path fill="#fde68a" d="M14.5 1 21 7.5h-4.5a2 2 0 0 1-2-2z" />
        <path
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          d="M7.5 13h9M7.5 17.5h6"
        />
      </>
    ),
  },
} satisfies Record<string, { viewBox: string; body: ReactNode }>;

export type SocialIconName = keyof typeof marks;

export default function SocialIcon({
  name,
  size = 24,
}: {
  name: SocialIconName;
  size?: number;
}) {
  const { viewBox, body } = marks[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
    >
      {body}
    </svg>
  );
}
