# Maju Franzan Photography — Landing

Landing de catálogo de fotos en venta. Hecha con Next.js + Tailwind CSS, lista para deployar en Vercel.

## Cómo agregar / editar fotos

Todo el contenido vive en un único archivo: [`data/photos.ts`](data/photos.ts).

Cada foto es un objeto con estos campos:

| Campo    | Qué es                                             | Obligatorio |
| -------- | -------------------------------------------------- | ----------- |
| `id`     | Identificador único (números consecutivos sirven)  | Sí          |
| `name`   | Nombre de la foto                                  | Sí          |
| `price`  | Precio (texto, ej. `"$ 15.000"`)                   | Sí          |
| `image`  | Link de la foto (URL de la imagen)                 | Sí          |
| `link`   | Link de compra (opcional; si no va, abre WhatsApp) | No          |

```ts
{
  id: "7",
  name: "Atardecer en el lago",
  price: "$ 15.000",
  image: "https://.../foto.jpg",
  link: "https://...", // opcional
},
```

### Configuración general

En el mismo archivo está el objeto `site`:

- `brand`: nombre que se muestra en la landing.
- `tagline`: subtítulo del hero.
- `description`: descripción del hero.
- `instagram`: link a tu Instagram.
- `whatsapp`: número de WhatsApp (con código de país, sin `+` ni espacios). Ej: `5491100000000`.

Cuando una foto **no tiene `link`**, el botón "Comprar" abre WhatsApp con un mensaje pre-armado:
`Hola! Quiero comprar la foto "nombre" (precio).`

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build y deploy

```bash
npm run build
```

Subí el repo a GitHub y conectalo en Vercel (framework Next.js, se detecta solo).
