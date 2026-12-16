import { Photo, site } from "@/data/photos";

function buyHref(photo: Photo) {
  if (photo.link) return photo.link;
  const message = `Hola! Quiero comprar la foto "${photo.name}" (${photo.price}).`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <figure className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={photo.image}
          alt={photo.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-foreground">
            {photo.name}
          </h3>
          <p className="text-sm text-accent">{photo.price}</p>
        </div>
        <a
          href={buyHref(photo)}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
        >
          Comprar
        </a>
      </figcaption>
    </figure>
  );
}
