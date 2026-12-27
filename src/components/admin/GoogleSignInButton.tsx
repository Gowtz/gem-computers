"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface GoogleSignInButtonProps {
  callbackURL?: string;
  disabled?: boolean;
}

export function GoogleSignInButton({
  callbackURL = "/admin",
  disabled = false,
}: GoogleSignInButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });
      if (result?.error) {
        setError(
          result.error.message ||
            "Google sign-in could not start. Check your OAuth credentials."
        );
        setLoading(false);
      }
    } catch {
      setError(
        "Unable to connect to authentication service. Verify .env.local credentials."
      );
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        disabled={disabled || loading}
        onClick={handleSignIn}
        className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-b from-[#262629] to-[#0A0A0C] px-5 text-[13.5px] font-medium text-white shadow-[0_6px_16px_-6px_rgba(10,10,12,0.5)] transition-all hover:from-[#323236] hover:to-[#141416] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin text-white" />
        ) : (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 shrink-0"
            >
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
              />
              <path
                fill="#4285F4"
                d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.2 2.5-2.4 3.2l3.7 2.9c2.2-2 3.4-5 3.4-8.4z"
              />
              <path
                fill="#FBBC05"
                d="M6 12c0-.7.1-1.3.3-1.9L2.5 7.2C1.8 8.6 1.4 10.3 1.4 12s.4 3.4 1.1 4.8l3.8-2.9c-.2-.6-.3-1.2-.3-1.9z"
              />
              <path
                fill="#34A853"
                d="M12 21.6c2.7 0 5-.9 6.6-2.4l-3.7-2.9c-.9.6-2 .9-2.9.9-2.3 0-4.3-1.5-5-3.6L3.2 16.5C4.8 19.6 8.1 21.6 12 21.6z"
              />
            </svg>
          </span>
        )}
        <span>
          {loading ? "Redirecting to Google…" : "Continue with Google"}
        </span>
      </button>

      {error && (
        <p className="mt-3 text-center text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
