import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhotoCard from "@/components/PhotoCard";
import { photos, site } from "@/data/photos";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">
            {site.tagline}
          </p>
          <h1 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">
            {site.brand}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-muted">
            {site.description}
          </p>
          <a
            href="#catalogo"
            className="mt-10 inline-block rounded-full border border-white/15 px-6 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Ver catálogo
          </a>
        </section>

        <section
          id="catalogo"
          className="mx-auto max-w-6xl px-6 pb-24"
        >
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl">Catálogo</h2>
            <p className="text-sm text-muted">
              {photos.length} {photos.length === 1 ? "foto" : "fotos"}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <PhotoCard key={photo.id} photo={photo} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
