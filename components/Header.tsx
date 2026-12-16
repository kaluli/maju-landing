import { site } from "@/data/photos";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-xl tracking-wide">
          {site.brand}
        </a>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a href="#catalogo" className="transition-colors hover:text-foreground">
            Catálogo
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Instagram
          </a>
        </nav>
      </div>
    </header>
  );
}
