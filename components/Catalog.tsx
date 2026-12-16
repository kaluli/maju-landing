"use client";

import { useState } from "react";
import { Obra } from "@/lib/obras";
import PhotoCard from "@/components/PhotoCard";
import ObraModal from "@/components/ObraModal";

export default function Catalog({ obras }: { obras: Obra[] }) {
  const [selected, setSelected] = useState<Obra | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {obras.map((obra) => (
          <PhotoCard
            key={obra.id}
            obra={obra}
            onClick={() => setSelected(obra)}
          />
        ))}
      </div>

      {selected && (
        <ObraModal obra={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
