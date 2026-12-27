import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertCircle, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/storefront/BrandLogo";
import { GoogleSignInButton } from "@/components/admin/GoogleSignInButton";
import { getCurrentAdmin } from "@/lib/auth";
import { isAuthConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Sign In",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

interface LoginPageProps {
  searchParams: Promise<{ error?: string; next?: string }>;
}

function sanitizeNextPath(raw?: string): string {
  if (!raw || !raw.startsWith("/admin")) return "/admin";
  return raw;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params.next);
  const authReady = isAuthConfigured();

  const existingAdmin = await getCurrentAdmin();
  if (existingAdmin) {
    redirect(nextPath);
  }

  const isUnauthorized = params.error === "unauthorized";

  return (
    <div className="grid min-h-screen w-full md:grid-cols-2">
      {/* Left 50% — Full-Height Daylight CRT Visual Panel */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#C9D8E8] p-10 md:flex lg:p-12">
        {/* Background CRT Artwork centered on the computer subject */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/login-bg.webp"
          alt="Gem Computers retro workstation in morning mist"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[66%_52%] select-none"
        />

        {/* Soft edge gradients strictly for crisp text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0F18]/45 via-transparent to-[#0A0F18]/65"
        />

        {/* Brand Mark Top-Left */}
        <div className="relative z-10">
          <BrandLogo size="sm" tone="light" />
        </div>

        {/* Bottom Copy + Frosted Restricted Gateway Card */}
        <div className="relative z-10 max-w-md space-y-5">
          <div>
            <h2 className="text-[24px] font-semibold leading-snug tracking-[-0.02em] text-white">
              Manage inventory with clarity
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] text-white/80">
              Update products, pricing, and stock status in real time.
              <br />
              Uploaded images are auto-optimized to WebP on Cloudflare R2.
              <br />
              Changes publish directly to the Gem Computers storefront.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/25 bg-white/15 px-4 py-3 backdrop-blur-md">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 shadow-sm">
              <ShieldCheck className="h-4 w-4 text-[#0071E3]" />
            </div>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-white">
                Restricted Staff Gateway
              </p>
              <p className="truncate text-[11.5px] text-white/75">
                Protected by verified Google OAuth &amp; allowlist access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Right 50% — Full-Height Pure White Sign-In Column */}
      <section className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-[340px] text-center">
          <div className="flex justify-center">
            <BrandLogo size="sm" showWordmark={false} tone="dark" />
          </div>

          <h1 className="mt-5 text-[24px] font-semibold tracking-[-0.025em] text-[#0A0A0C]">
            Welcome to Gem Computers
          </h1>
          <p className="mt-2 text-[13.5px] text-[#6E6E73]">
            Sign in with your authorized Google account
          </p>

          {isUnauthorized && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-left text-xs leading-relaxed text-red-700"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                This Google account is not on the allowlist. Ask a store owner
                to add your email.
              </span>
            </div>
          )}

          {!authReady && (
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-left text-xs leading-relaxed text-amber-800">
              <p className="font-semibold">Credentials Pending</p>
              <p className="mt-0.5">
                Add real Neon, Better Auth, and Google OAuth credentials in{" "}
                <code>.env.local</code> to enable sign-in.
              </p>
            </div>
          )}

          <div className="mt-8">
            <GoogleSignInButton callbackURL={nextPath} disabled={!authReady} />
          </div>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-black/[0.07]" />
            <span className="text-[11px] font-medium text-[#9A9AA0]">
              Allowlist only
            </span>
            <span className="h-px flex-1 bg-black/[0.07]" />
          </div>

          <p className="text-[12px] leading-relaxed text-[#6E6E73]">
            Only owner and staff Google emails can access the inventory portal.{" "}
            <Link
              href="/"
              className="font-medium text-[#0071E3] transition-colors hover:text-[#005BB5]"
            >
              Back to storefront
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Suspense
        fallback={
          <div className="grid min-h-screen w-full md:grid-cols-2">
            <div className="hidden bg-[#DCE6F0] md:block" />
            <div className="bg-white" />
          </div>
        }
      >
        <LoginContent searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
