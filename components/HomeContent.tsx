import { Suspense } from "react";
import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Catalog from "@/components/Catalog";
import { site } from "@/data/site";
import { listObras } from "@/lib/obras-db";
import { Obra } from "@/lib/obras";

function CatalogHeading({ count }: { count?: number }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <h2 className="font-display text-2xl">Catálogo</h2>
      {count !== undefined && (
        <p className="text-sm text-muted">
          {count} {count === 1 ? "obra" : "obras"}
        </p>
      )}
    </div>
  );
}

async function CatalogSection() {
  // El catálogo se lee en cada visita, así los cambios del admin se ven al instante.
  await connection();

  let obras: Obra[];
  try {
    obras = await listObras();
  } catch (error) {
    console.error("No se pudo leer el catálogo:", error);
    return (
      <>
        <CatalogHeading />
        <p className="text-sm text-muted">
          El catálogo no está disponible en este momento.
        </p>
      </>
    );
  }

  return (
    <>
      <CatalogHeading count={obras.length} />
      {obras.length === 0 ? (
        <p className="text-sm text-muted">Todavía no hay obras publicadas.</p>
      ) : (
        <Catalog obras={obras} />
      )}
    </>
  );
}

export default function HomeContent() {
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

        <section id="catalogo" className="mx-auto max-w-6xl px-6 pb-24">
          <Suspense fallback={<CatalogHeading />}>
            <CatalogSection />
          </Suspense>
        </section>
      </main>

      <Footer />
    </>
  );
}
