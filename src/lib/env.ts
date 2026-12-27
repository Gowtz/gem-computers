import "server-only";

const DUMMY_MARKERS = [
  "dummy",
  "ep-example",
  "replace-with-",
  "000000000000",
  "example.com",
];

function isRealValue(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !DUMMY_MARKERS.some((marker) =>
    trimmed.toLowerCase().includes(marker)
  );
}

export function isDatabaseConfigured(): boolean {
  return isRealValue(process.env.DATABASE_URL);
}

export function isR2Configured(): boolean {
  return (
    isRealValue(process.env.R2_ACCOUNT_ID) &&
    isRealValue(process.env.R2_ACCESS_KEY_ID) &&
    isRealValue(process.env.R2_SECRET_ACCESS_KEY) &&
    isRealValue(process.env.R2_BUCKET_NAME) &&
    isRealValue(process.env.R2_PUBLIC_URL)
  );
}

export function isAuthConfigured(): boolean {
  return (
    isDatabaseConfigured() &&
    isRealValue(process.env.BETTER_AUTH_SECRET) &&
    isRealValue(process.env.GOOGLE_CLIENT_ID) &&
    isRealValue(process.env.GOOGLE_CLIENT_SECRET)
  );
}

export function getSeedAdminEmails(): string[] {
  const raw = process.env.ADMIN_SEED_EMAILS ?? "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.length > 0 && !e.endsWith("@example.com"));
}

export function getSiteUrl(): string {
  return (
    process.env.BETTER_AUTH_URL?.replace(/\/+$/, "") ||
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "http://localhost:3000"
  );
}
