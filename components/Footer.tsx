import { site } from "@/data/photos";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
        <p className="font-display text-foreground">{site.brand}</p>
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-foreground"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
