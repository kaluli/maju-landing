"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.replace("/admin/dashboard");
      router.refresh();
    } else {
      setError("Contraseña incorrecta");
    }
    setLoading(false);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-sm rounded-lg border border-white/10 bg-white/[0.02] p-8"
    >
      <h1 className="font-display text-2xl">Admin</h1>
      <p className="mt-1 text-sm text-muted">
        Ingresá la contraseña para editar el catálogo.
      </p>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Contraseña"
        autoFocus
        className="mt-6 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
      />
      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={loading || !password}
        className="mt-6 w-full rounded-full bg-foreground py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-40 max-md:min-h-11"
      >
        {loading ? "Ingresando..." : "Ingresar"}
      </button>
    </form>
  );
}
