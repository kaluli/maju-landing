import { Obra } from "@/lib/obras";

export default function PhotoCard({
  obra,
  onClick,
}: {
  obra: Obra;
  onClick: () => void;
}) {
  const subtitle = [obra.categoria, obra.lugar, obra.anio]
    .filter(Boolean)
    .join(" · ");

  return (
    <a
      href={`/obra/${obra.id}`}
      onClick={(e) => {
        // Con Cmd/Ctrl/Shift se abre como un link normal.
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onClick();
      }}
      className="group block overflow-hidden rounded-lg border border-white/10 bg-white/[0.02] text-left"
    >
      <div className="aspect-[4/3] overflow-hidden">
        {obra.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={obra.imagen}
            alt={obra.obra}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-white/5" />
        )}
      </div>
      <div className="flex items-center justify-between gap-4 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-foreground">
            {obra.obra || "(sin nombre)"}
          </h3>
          {subtitle && (
            <p className="truncate text-xs text-muted">{subtitle}</p>
          )}
        </div>
        {obra.precio && (
          <span className="shrink-0 text-sm text-accent">{obra.precio}</span>
        )}
      </div>
    </a>
  );
}
