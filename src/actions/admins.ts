"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { requireOwnerAction } from "@/lib/auth";
import { adminEmailSchema } from "@/lib/validators/product";
import type { ActionResult } from "./products";

export async function addAdminUserAction(rawInput: {
  email: string;
  name?: string;
  role: "owner" | "staff";
}): Promise<ActionResult> {
  try {
    await requireOwnerAction();
    const parsed = adminEmailSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid email details.",
      };
    }

    const db = getDb();

    // Prevent overwriting or demoting the exclusive dev account
    const [existing] = await db
      .select({ id: schema.adminUsers.id, role: schema.adminUsers.role })
      .from(schema.adminUsers)
      .where(eq(schema.adminUsers.email, parsed.data.email))
      .limit(1);

    if (existing?.role === "dev") {
      return {
        ok: false,
        error: "Forbidden. The developer account cannot be modified.",
      };
    }

    await db
      .insert(schema.adminUsers)
      .values({
        email: parsed.data.email,
        name: parsed.data.name,
        role: parsed.data.role,
        active: true,
      })
      .onConflictDoUpdate({
        target: schema.adminUsers.email,
        set: {
          name: parsed.data.name,
          role: parsed.data.role,
          active: true,
        },
      });

    revalidatePath("/admin/admins");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save admin email.",
    };
  }
}

export async function setAdminActiveAction(
  id: string,
  active: boolean
): Promise<ActionResult> {
  try {
    const current = await requireOwnerAction();
    if (current.id === id && !active) {
      return { ok: false, error: "You cannot deactivate your own account." };
    }

    const db = getDb();
    const [target] = await db
      .select({ id: schema.adminUsers.id, role: schema.adminUsers.role })
      .from(schema.adminUsers)
      .where(eq(schema.adminUsers.id, id))
      .limit(1);

    if (!target) {
      return { ok: false, error: "Account not found." };
    }
    if (target.role === "dev") {
      return {
        ok: false,
        error: "Forbidden. The developer account cannot be deactivated.",
      };
    }

    await db
      .update(schema.adminUsers)
      .set({ active })
      .where(eq(schema.adminUsers.id, id));

    revalidatePath("/admin/admins");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update admin status.",
    };
  }
}

export async function removeAdminUserAction(id: string): Promise<ActionResult> {
  try {
    const current = await requireOwnerAction();
    if (current.id === id) {
      return { ok: false, error: "You cannot remove your own account." };
    }

    const db = getDb();
    const [target] = await db
      .select({ id: schema.adminUsers.id, role: schema.adminUsers.role })
      .from(schema.adminUsers)
      .where(eq(schema.adminUsers.id, id))
      .limit(1);

    if (!target) {
      return { ok: false, error: "Account not found." };
    }
    if (target.role === "dev") {
      return {
        ok: false,
        error: "Forbidden. The developer account cannot be removed.",
      };
    }

    await db.delete(schema.adminUsers).where(eq(schema.adminUsers.id, id));
    revalidatePath("/admin/admins");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to remove admin email.",
    };
  }
}
