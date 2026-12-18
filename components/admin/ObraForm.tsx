"use client";

import { FormEvent, useState } from "react";
import { Obra, OBRA_FIELDS, ObraInput, emptyObra } from "@/lib/obras";

export default function ObraForm({
  initial,
  onClose,
  onSaved,
}: {
  initial: Obra | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [values, setValues] = useState<ObraInput>(
    initial
      ? {
          categoria: initial.categoria,
          numero: initial.numero,
          obra: initial.obra,
          tipo_impresion: initial.tipo_impresion,
          enmarcado: initial.enmarcado,
          medidas: initial.medidas,
          lugar: initial.lugar,
          anio: initial.anio,
          precio: initial.precio,
          observaciones: initial.observaciones,
          imagen: initial.imagen,
          link: initial.link,
          orden: initial.orden,
        }
      : emptyObra(),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set(key: keyof ObraInput, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      ...values,
      orden: Number(values.orden) || 0,
    };
    const res = await fetch(
      initial ? `/api/obras/${initial.id}` : "/api/obras",
      {
        method: initial ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    if (res.ok) {
      onSaved();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Error al guardar");
    }
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 sm:p-8 max-md:p-2">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-2xl rounded-lg border border-white/10 bg-[#141416] p-6 max-md:h-fit max-md:min-w-0 max-md:p-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl">
            {initial ? "Editar obra" : "Nueva obra"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-muted transition-colors hover:text-foreground max-md:min-h-11 max-md:min-w-11"
          >
            Cerrar
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 max-sm:grid-cols-1 max-md:[&>*]:min-w-0">
          {OBRA_FIELDS.map((field) => (
            <div
              key={field.key}
              className={field.textarea ? "sm:col-span-2" : ""}
            >
              <label className="mb-1 block text-xs text-muted">
                {field.label}
              </label>
              {field.textarea ? (
                <textarea
                  value={values[field.key] as string}
                  onChange={(e) => set(field.key, e.target.value)}
                  rows={3}
                  className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
                />
              ) : (
                <input
                  value={values[field.key] as string}
                  onChange={(e) => set(field.key, e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
                />
              )}
            </div>
          ))}

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs text-muted">
              Imagen (URL)
            </label>
            <input
              value={values.imagen}
              onChange={(e) => set("imagen", e.target.value)}
              placeholder="Dirección de la imagen o link de Pixieset"
              className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
            />
            {values.imagen && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={values.imagen}
                alt="Vista previa"
                className="mt-2 h-32 w-full rounded-md object-cover"
              />
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs text-muted">
              Link de compra (opcional)
            </label>
            <input
              value={values.link}
              onChange={(e) => set("link", e.target.value)}
              placeholder="Si va vacío, abre WhatsApp"
              className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-muted">Orden</label>
            <input
              type="number"
              value={values.orden}
              onChange={(e) => set("orden", e.target.value)}
              className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <div className="mt-6 flex justify-end gap-3 max-md:grid max-md:grid-cols-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-5 py-2 text-sm transition-colors hover:border-foreground max-md:min-h-11"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-40 max-md:min-h-11"
          >
            {saving ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
