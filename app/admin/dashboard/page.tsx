import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { listObras } from "@/lib/obras-db";
import { Obra } from "@/lib/obras";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default async function AdminDashboardPage() {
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
