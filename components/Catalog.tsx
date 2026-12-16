"use client";

import { usePathname } from "next/navigation";
import { Obra } from "@/lib/obras";
import PhotoCard from "@/components/PhotoCard";
import ObraModal from "@/components/ObraModal";

export default function Catalog({ obras }: { obras: Obra[] }) {
  const pathname = usePathname();
  const selected = obras.find((obra) => pathname === `/obra/${obra.id}`);

  function open(obra: Obra) {
    window.history.pushState({ desdeCatalogo: true }, "", `/obra/${obra.id}`);
  }

  function close() {
    // Si se abrió desde la grilla, "Cerrar" equivale a volver atrás.
    if (window.history.state?.desdeCatalogo) window.history.back();
    else window.history.pushState(null, "", "/");
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {obras.map((obra) => (
          <PhotoCard
            key={obra.id}
            obra={obra}
            onClick={() => open(obra)}
          />
        ))}
      </div>

      {selected && (
        <ObraModal obra={selected} onClose={close} />
      )}
    </>
  );
}
