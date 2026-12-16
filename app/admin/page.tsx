import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

async function LoginGate() {
  if (await isAdmin()) {
    redirect("/admin/dashboard");
  }
  return <LoginForm />;
}

export default function AdminPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 max-md:min-h-dvh max-md:px-4">
      <Suspense fallback={<p className="text-sm text-muted">Cargando...</p>}>
        <LoginGate />
      </Suspense>
    </main>
  );
}
