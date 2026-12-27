"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { AdminUserRow } from "@/db/schema";
import {
  addAdminUserAction,
  removeAdminUserAction,
  setAdminActiveAction,
} from "@/actions/admins";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

interface AdminsManagerProps {
  admins: AdminUserRow[];
  currentAdminId: string;
}

export function AdminsManager({ admins, currentAdminId }: AdminsManagerProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"owner" | "staff">("staff");
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await addAdminUserAction({ email, name, role });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Could not add email.");
      return;
    }
    setEmail("");
    setName("");
    setRole("staff");
    startTransition(() => router.refresh());
  };

  const handleToggleActive = async (row: AdminUserRow) => {
    setError(null);
    setBusyId(row.id);
    const result = await setAdminActiveAction(row.id, !row.active);
    setBusyId(null);
    if (!result.ok) {
      setError(result.error || "Failed to update access.");
      return;
    }
    startTransition(() => router.refresh());
  };

  const handleRemove = async (row: AdminUserRow) => {
    if (!window.confirm(`Remove ${row.email} from the login allowlist?`)) return;
    setError(null);
    setBusyId(row.id);
    const result = await removeAdminUserAction(row.id);
    setBusyId(null);
    if (!result.ok) {
      setError(result.error || "Failed to remove email.");
      return;
    }
    startTransition(() => router.refresh());
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-adm-fg">
          Access allowlist
        </h2>
        <p className="text-xs text-adm-muted-fg">
          Only verified Google accounts listed below can sign in at{" "}
          <code className="rounded bg-adm-muted px-1 py-0.5">/login</code>.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-500">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Add team member</CardTitle>
          <CardDescription>
            Grant owner or staff access using their Google email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleAdd}
            className="grid gap-3 sm:grid-cols-12 sm:items-end"
          >
            <div className="space-y-1.5 sm:col-span-5">
              <Label htmlFor="admin-email">Google email *</Label>
              <Input
                id="admin-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@gmail.com"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-3">
              <Label htmlFor="admin-name">Name</Label>
              <Input
                id="admin-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Store Staff"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="admin-role">Role</Label>
              <Select
                id="admin-role"
                value={role}
                onChange={(e) => setRole(e.target.value as "owner" | "staff")}
              >
                <option value="staff">Staff</option>
                <option value="owner">Owner</option>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                <span>Allow</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <ul className="divide-y divide-adm-border">
          {admins.map((row) => {
            const isSelf = row.id === currentAdminId;
            const isDev = row.role === "dev";
            const isLocked = isSelf || isDev;
            const busy = busyId === row.id;
            return (
              <li
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-medium text-adm-fg">
                      {row.email}
                    </p>
                    <Badge
                      variant={isDev ? "info" : "secondary"}
                      className="uppercase tracking-wider text-[10px]"
                    >
                      {row.role}
                    </Badge>
                    {isSelf && (
                      <Badge variant="success" className="text-[10px]">
                        You
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-adm-muted-fg">
                    {row.name || "—"}
                    {row.lastLoginAt
                      ? ` · Last login ${new Date(row.lastLoginAt).toLocaleDateString("en-IN")}`
                      : " · Never signed in"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busy || isLocked}
                    onClick={() => handleToggleActive(row)}
                    className="disabled:opacity-50"
                  >
                    <Badge variant={row.active ? "success" : "secondary"}>
                      {row.active ? "Active" : "Disabled"}
                    </Badge>
                  </button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    disabled={busy || isLocked}
                    onClick={() => handleRemove(row)}
                    aria-label={`Remove ${row.email}`}
                    className="hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
