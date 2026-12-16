export type Obra = {
  id: string;
  categoria: string;
  numero: string;
  obra: string;
  tipo_impresion: string;
  enmarcado: string;
  medidas: string;
  lugar: string;
  anio: string;
  precio: string;
  observaciones: string;
  imagen: string;
  link: string;
  orden: number;
  created_at: string;
};

export type ObraInput = Omit<Obra, "id" | "created_at">;

export const OBRA_FIELDS: {
  key: keyof ObraInput;
  label: string;
  textarea?: boolean;
}[] = [
  { key: "categoria", label: "Categoría" },
  { key: "numero", label: "N.º" },
  { key: "obra", label: "Obra" },
  { key: "tipo_impresion", label: "Tipo de impresión / papel" },
  { key: "enmarcado", label: "Enmarcado / terminación" },
  { key: "medidas", label: "Medidas" },
  { key: "lugar", label: "Lugar" },
  { key: "anio", label: "Año" },
  { key: "precio", label: "Precio (ARS)" },
  { key: "observaciones", label: "Observaciones", textarea: true },
];

export const CATEGORIAS = [
  "Patagonia",
  "Neuquén",
  "Street Photography",
  "Edificios Urbanos",
  "Blanco y Negro",
  "Naturaleza",
  "Mar",
];

export function emptyObra(): ObraInput {
  return {
    categoria: "",
    numero: "",
    obra: "",
    tipo_impresion: "",
    enmarcado: "",
    medidas: "",
    lugar: "",
    anio: "",
    precio: "",
    observaciones: "",
    imagen: "",
    link: "",
    orden: 0,
  };
}
