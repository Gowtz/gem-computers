import { NextResponse } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";
import { isAuthConfigured } from "@/lib/env";

async function handleAuthRequest(request: Request) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Google login is not configured yet. Replace dummy values in .env.local (DATABASE_URL, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET).",
      },
      { status: 503 }
    );
  }

  const handler = toNextJsHandler(getAuth());
  if (request.method === "GET") {
    return handler.GET(request);
  }
  return handler.POST(request);
}

export async function GET(request: Request) {
  return handleAuthRequest(request);
}

export async function POST(request: Request) {
  return handleAuthRequest(request);
}
