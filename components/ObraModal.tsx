"use client";

import { Obra } from "@/lib/obras";
import { site } from "@/data/site";

function buyHref(obra: Obra) {
  if (obra.link) return obra.link;
  const message = `Hola! Quiero comprar la foto "${obra.obra}" (${obra.precio}).`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

const DETAILS: { key: keyof Obra; label: string }[] = [
  { key: "categoria", label: "Categoría" },
  { key: "numero", label: "N.º" },
  { key: "tipo_impresion", label: "Tipo de impresión / papel" },
  { key: "enmarcado", label: "Enmarcado / terminación" },
  { key: "medidas", label: "Medidas" },
  { key: "lugar", label: "Lugar" },
  { key: "anio", label: "Año" },
  { key: "precio", label: "Precio (ARS)" },
  { key: "observaciones", label: "Observaciones" },
];

export default function ObraModal({
  obra,
  onClose,
}: {
  obra: Obra;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-white/10 bg-[#141416]"
        onClick={(e) => e.stopPropagation()}
      >
        {obra.imagen && (
          <div className="aspect-[4/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={obra.imagen}
              alt={obra.obra}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl">{obra.obra || "Sin título"}</h2>
              {obra.numero && (
                <p className="mt-1 text-sm text-muted">N.º {obra.numero}</p>
              )}
            </div>
            {obra.precio && (
              <span className="shrink-0 text-lg text-accent">{obra.precio}</span>
            )}
          </div>

          <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {DETAILS.map(({ key, label }) => {
              const value = obra[key];
              if (!value) return null;
              return (
                <div key={key} className="text-sm">
                  <dt className="text-xs uppercase tracking-wide text-muted">
                    {label}
                  </dt>
                  <dd className="mt-0.5 whitespace-pre-wrap text-foreground">
                    {value}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-8 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="rounded-full border border-white/15 px-5 py-2 text-sm transition-colors hover:border-foreground"
            >
              Cerrar
            </button>
            <a
              href={buyHref(obra)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Comprar
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
