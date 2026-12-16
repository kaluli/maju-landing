# Maju Franzan Photography — Landing + Admin

Landing de catálogo de obras fotográficas en venta, con panel de administración para editar precios y campos de cada obra. Hecha con Next.js + Tailwind CSS + Supabase (Postgres).

## Qué hay

- **Sitio público** (`/`): catálogo de obras. Cada tarjeta muestra la foto, el nombre, categoría/lugar/año y el precio. Al hacer clic se abre el detalle completo y el botón "Comprar" (WhatsApp o link).
- **Link por obra** (`/obra/<id>`): abre la portada con esa obra a la vista, ideal para un NFC. En el admin se copia con "Copiar link". El link cambia si la obra se borra y se vuelve a cargar; editarla no lo cambia.
- **Panel admin** (`/admin`): protegido por contraseña. Permite agregar, editar y borrar obras, con todos estos campos:

  Categoría · N.º · Obra · Tipo de impresión / papel · Enmarcado / terminación · Medidas · Lugar · Año · Precio (ARS) · Observaciones · Imagen (URL) · Link de compra · Orden.

## Configuración

### 1. Supabase (base de datos)

1. Creá una cuenta y un proyecto en [supabase.com](https://supabase.com).
2. En **SQL Editor**, pegá y ejecutá el contenido de [`supabase/migration.sql`](supabase/migration.sql). Esto crea la tabla `obras`.
3. Copiá las credenciales:
   - **Project Settings → API**: `Project URL` → `SUPABASE_URL`.
   - **Project Settings → API**: `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`.

### 2. Variables de entorno

Creá un archivo `.env.local` (copiá de `.env.example`):

```env
SUPABASE_URL="..."
SUPABASE_SERVICE_ROLE_KEY="..."
ADMIN_PASSWORD="tu-contraseña"
```

### 3. Datos del sitio

Editá [`data/site.ts`](data/site.ts): nombre, tagline, descripción, Instagram y número de WhatsApp (con código de país, sin `+` ni espacios, ej. `5491100000000`).

## Desarrollo

```bash
npm install
npm run dev
```

- Sitio: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

## Deploy en Vercel

1. Subí el repo a GitHub.
2. En Vercel, importá el repo (detecta Next.js solo).
3. En **Settings → Environment Variables**, agregá `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y `ADMIN_PASSWORD`.
   Si usás la integración de Supabase con el prefijo `FERIA_`, no hace falta cargar las dos primeras: la app toma `FERIA_SUPABASE_URL` y `FERIA_SUPABASE_SERVICE_ROLE_KEY`. La migración SQL hay que ejecutarla igual.
4. Deploy. El admin queda en `https://tu-dominio/admin`.
