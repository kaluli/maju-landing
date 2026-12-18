// Convierte un link para compartir de Pixieset (una página web) en la dirección
// de la imagen, que es lo que necesita el campo "Imagen (URL)".
// Cualquier otra dirección se deja como está.

const TAMANO = "xlarge";

function esPixieset(host: string) {
  return host === "pixieset.com" || host.endsWith(".pixieset.com");
}

export async function resolverImagen(valor: string): Promise<string> {
  const texto = valor.trim();
  let url: URL;
  try {
    url = new URL(texto);
  } catch {
    return texto;
  }

  // Solo páginas de "compartir" de Pixieset; las imágenes directas pasan igual.
  if (
    url.protocol !== "https:" ||
    !esPixieset(url.hostname) ||
    url.hostname.startsWith("images.") ||
    !url.pathname.startsWith("/share/")
  ) {
    return texto;
  }

  const res = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok || !esPixieset(new URL(res.url).hostname)) {
    throw new Error("No se pudo abrir el link de Pixieset.");
  }

  const html = await res.text();
  const meta = html.match(/<meta[^>]*property=["']og:image["'][^>]*>/i)?.[0];
  const imagen = meta?.match(/content=["']([^"']+)["']/i)?.[1];
  if (!imagen) throw new Error("Ese link de Pixieset no trae ninguna imagen.");

  const final = new URL(imagen.replace(/-(small|medium|large|xlarge|xxlarge)\./i, `-${TAMANO}.`));
  if (final.protocol !== "https:" || final.hostname !== "images.pixieset.com") {
    throw new Error("La imagen de ese link de Pixieset no es válida.");
  }
  return final.toString();
}
