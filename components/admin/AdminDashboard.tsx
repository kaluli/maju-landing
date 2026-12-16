"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Obra } from "@/lib/obras";
import { site } from "@/data/site";
import ObraForm from "@/components/admin/ObraForm";

export default function AdminDashboard({
  initialObras,
}: {
  initialObras: Obra[];
}) {
  const router = useRouter();
  const [obras, setObras] = useState<Obra[]>(initialObras);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Obra | null>(null);
  const [creating, setCreating] = useState(false);

  const [copiedId, setCopiedId] = useState("");

  async function onCopyLink(obra: Obra) {
    const url = `${site.url}/obra/${obra.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(obra.id);
    } catch {
      prompt("Copiá el link:", url);
    }
  }

  async function load() {
    setLoading(true);
    setError("");
    const res = await fetch("/api/obras");
    if (res.ok) {
      setObras(await res.json());
    } else {
      setError("No se pudieron cargar las obras.");
    }
    setLoading(false);
  }

  async function onLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  async function onDelete(obra: Obra) {
    if (!confirm(`¿Borrar "${obra.obra || "sin nombre"}"?`)) return;
    const res = await fetch(`/api/obras/${obra.id}`, { method: "DELETE" });
    if (res.ok) load();
  }

  const formOpen = creating || editing !== null;

  return (
    <main className="mx-auto max-w-6xl px-6 py-10 max-md:px-4 max-md:py-6">
      <div className="flex items-center justify-between max-md:flex-col max-md:items-stretch max-md:gap-4">
        <h1 className="font-display text-3xl">Catálogo</h1>
        <div className="flex items-center gap-3 max-md:grid max-md:grid-cols-2">
          <Link
            href="/"
            className="rounded-full border border-white/15 px-4 py-2 text-sm transition-colors hover:border-foreground max-md:flex max-md:min-h-11 max-md:items-center max-md:justify-center"
          >
            Ver sitio
          </Link>
          <button
            onClick={() => setCreating(true)}
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 max-md:order-last max-md:col-span-2 max-md:min-h-11"
          >
            + Agregar obra
          </button>
          <button
            onClick={onLogout}
            className="rounded-full border border-white/15 px-4 py-2 text-sm transition-colors hover:border-red-400 hover:text-red-400 max-md:min-h-11"
          >
            Salir
          </button>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      {loading ? (
        <p className="mt-8 text-sm text-muted">Cargando...</p>
      ) : obras.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          No hay obras todavía. Clic en &quot;+ Agregar obra&quot;.
        </p>
      ) : (
        <>
        {/* Móvil: una tarjeta por obra en lugar de la tabla. */}
        <ul className="mt-6 space-y-3 md:hidden">
          {obras.map((obra) => (
            <li
              key={obra.id}
              className="rounded-lg border border-white/10 bg-white/[0.02] p-3"
            >
              <div className="flex items-center gap-3">
                {obra.imagen ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={obra.imagen}
                    alt=""
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded object-cover"
                  />
                ) : (
                  <div className="h-16 w-16 shrink-0 rounded bg-white/5" />
                )}
                <div className="min-w-0 break-words">
                  <p className="text-sm font-medium">
                    {obra.obra || "(sin nombre)"}
                  </p>
                  <p className="text-xs text-muted">
                    {[obra.medidas, obra.categoria].filter(Boolean).join(" · ")}
                  </p>
                  <p className="text-sm text-accent">{obra.precio}</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                <button
                  onClick={() => onCopyLink(obra)}
                  className="min-h-11 rounded-md border border-white/15"
                >
                  {copiedId === obra.id ? "¡Copiado!" : "Copiar link"}
                </button>
                <button
                  onClick={() => setEditing(obra)}
                  className="min-h-11 rounded-md border border-white/15"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(obra)}
                  className="min-h-11 rounded-md border border-white/15 text-red-400"
                >
                  Borrar
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 hidden overflow-x-auto rounded-lg border border-white/10 md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3">Obra</th>
                <th className="px-4 py-3">Categoría</th>
                <th className="px-4 py-3">Precio</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {obras.map((obra) => (
                <tr key={obra.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {obra.imagen && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={obra.imagen}
                          alt=""
                          className="h-10 w-14 rounded object-cover"
                        />
                      )}
                      <span className="font-medium">
                        {obra.obra || "(sin nombre)"}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{obra.categoria}</td>
                  <td className="px-4 py-3 text-accent">{obra.precio}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onCopyLink(obra)}
                      className="mr-3 text-muted transition-colors hover:text-accent"
                    >
                      {copiedId === obra.id ? "¡Copiado!" : "Copiar link"}
                    </button>
                    <button
                      onClick={() => setEditing(obra)}
                      className="mr-3 text-muted transition-colors hover:text-foreground"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => onDelete(obra)}
                      className="text-muted transition-colors hover:text-red-400"
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}

      {formOpen && (
        <ObraForm
          initial={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={() => {
            setCreating(false);
            setEditing(null);
            load();
          }}
        />
      )}
    </main>
  );
}
