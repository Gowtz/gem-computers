import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminsManager } from "@/components/admin/AdminsManager";
import { requireAdminPage } from "@/lib/auth";
import { getAdminUsersList } from "@/lib/products";

async function AdminsContent() {
  const admin = await requireAdminPage();
  if (admin.role !== "owner" && admin.role !== "dev") {
    redirect("/admin");
  }

  const admins = await getAdminUsersList();
  return <AdminsManager admins={admins} currentAdminId={admin.id} />;
}

export default function AdminsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-10 w-48 animate-pulse rounded-md bg-adm-muted" />
          <div className="h-32 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
          <div className="h-48 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
        </div>
      }
    >
      <AdminsContent />
    </Suspense>
  );
}
