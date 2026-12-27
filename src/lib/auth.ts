import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import {
  getSeedAdminEmails,
  getSiteUrl,
  isAuthConfigured,
  isDatabaseConfigured,
} from "./env";

export interface CurrentAdmin {
  id: string;
  email: string;
  name: string;
  role: "dev" | "owner" | "staff";
  image: string | null;
}

async function ensureAllowedAdminEmail(
  rawEmail: string,
  emailVerified: boolean,
  displayName?: string | null
): Promise<typeof schema.adminUsers.$inferSelect | null> {
  if (!emailVerified) return null;
  const email = rawEmail.trim().toLowerCase();
  if (!email) return null;

  const db = getDb();
  const [existing] = await db
    .select()
    .from(schema.adminUsers)
    .where(eq(schema.adminUsers.email, email))
    .limit(1);

  if (existing) {
    if (!existing.active) return null;
    await db
      .update(schema.adminUsers)
      .set({
        lastLoginAt: new Date(),
        ...(displayName && !existing.name ? { name: displayName } : {}),
      })
      .where(eq(schema.adminUsers.id, existing.id));
    return existing;
  }

  // Auto-bootstrap owner email(s) listed in ADMIN_SEED_EMAILS on first verified Google sign-in
  const seedEmails = getSeedAdminEmails();
  if (seedEmails.includes(email)) {
    const [created] = await db
      .insert(schema.adminUsers)
      .values({
        email,
        name: displayName ?? "Owner",
        role: "owner",
        active: true,
        lastLoginAt: new Date(),
      })
      .returning();
    return created;
  }

  return null;
}

function createAuthInstance() {
  const db = getDb();

  return betterAuth({
    secret: process.env.BETTER_AUTH_SECRET!,
    baseURL: getSiteUrl(),
    database: drizzleAdapter(db, {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        prompt: "select_account",
      },
    },
    account: {
      accountLinking: {
        enabled: true,
        trustedProviders: ["google"],
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7, // 7 days
      updateAge: 60 * 60 * 24, // refresh daily
    },
    databaseHooks: {
      user: {
        create: {
          before: async (incomingUser) => {
            const allowed = await ensureAllowedAdminEmail(
              incomingUser.email,
              Boolean(incomingUser.emailVerified),
              incomingUser.name
            );
            if (!allowed) {
              throw new APIError("FORBIDDEN", {
                message: "This Google account is not authorized to access the admin portal.",
              });
            }
            return {
              data: {
                ...incomingUser,
                email: incomingUser.email.trim().toLowerCase(),
              },
            };
          },
        },
      },
      session: {
        create: {
          before: async (incomingSession) => {
            const [authUser] = await db
              .select()
              .from(schema.user)
              .where(eq(schema.user.id, incomingSession.userId))
              .limit(1);

            if (!authUser) {
              throw new APIError("FORBIDDEN", {
                message: "User account not found.",
              });
            }

            const allowed = await ensureAllowedAdminEmail(
              authUser.email,
              Boolean(authUser.emailVerified),
              authUser.name
            );
            if (!allowed) {
              throw new APIError("FORBIDDEN", {
                message: "This Google account is not authorized to access the admin portal.",
              });
            }

            return { data: incomingSession };
          },
        },
      },
    },
    onAPIError: {
      errorURL: "/login?error=unauthorized",
    },
    plugins: [nextCookies()],
  });
}

let cachedAuth: ReturnType<typeof createAuthInstance> | null = null;

export function getAuth() {
  if (!isAuthConfigured()) {
    throw new Error(
      "Authentication is not configured. Set real DATABASE_URL, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, and GOOGLE_CLIENT_SECRET credentials in .env.local or Vercel Environment Variables."
    );
  }
  if (!cachedAuth) {
    cachedAuth = createAuthInstance();
  }
  return cachedAuth;
}

/**
 * Returns the currently signed-in allowlisted admin, or null if not signed in
 * or if credentials are not yet configured.
 */
export async function getCurrentAdmin(): Promise<CurrentAdmin | null> {
  if (!isAuthConfigured() || !isDatabaseConfigured()) {
    return null;
  }

  try {
    const auth = getAuth();
    const sessionData = await auth.api.getSession({
      headers: await headers(),
    });
    if (!sessionData?.user?.email) {
      return null;
    }

    const email = sessionData.user.email.trim().toLowerCase();
    const db = getDb();
    const [admin] = await db
      .select()
      .from(schema.adminUsers)
      .where(and(eq(schema.adminUsers.email, email), eq(schema.adminUsers.active, true)))
      .limit(1);

    if (!admin) {
      return null;
    }

    return {
      id: admin.id,
      email: admin.email,
      name: admin.name || sessionData.user.name || admin.email,
      role: admin.role,
      image: sessionData.user.image ?? null,
    };
  } catch {
    return null;
  }
}

/**
 * Server Component guard: redirects unauthenticated visitors to the hidden /login route.
 */
export async function requireAdminPage(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/login");
  }
  return admin;
}

/**
 * Server Action & Route Handler guard: throws an explicit error when unauthorized.
 */
export async function requireAdminAction(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    throw new Error("Unauthorized. Please sign in at /login.");
  }
  return admin;
}

export async function requireOwnerAction(): Promise<CurrentAdmin> {
  const admin = await requireAdminAction();
  if (admin.role !== "owner" && admin.role !== "dev") {
    throw new Error("Forbidden. Owner or dev access is required.");
  }
  return admin;
}
