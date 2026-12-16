import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { listObras } from "@/lib/obras-db";
import { Obra } from "@/lib/obras";
import AdminDashboard from "@/components/admin/AdminDashboard";

async function Dashboard() {
  if (!(await isAdmin())) {
    redirect("/admin");
  }

  let obras: Obra[] = [];
  try {
    obras = await listObras();
  } catch {
    obras = [];
  }

  return <AdminDashboard initialObras={obras} />;
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={<p className="px-6 py-10 text-sm text-muted">Cargando...</p>}
    >
      <Dashboard />
    </Suspense>
  );
}
