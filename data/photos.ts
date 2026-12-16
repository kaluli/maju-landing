export type Photo = {
  id: string;
  name: string;
  price: string;
  image: string;
  link?: string;
};

export const site = {
  brand: "Maju Franzan",
  tagline: "Photography",
  description: "Catálogo de impresiones fotográficas en venta.",
  instagram: "https://www.instagram.com/majufranzan/",
  whatsapp: "5491100000000",
};

export const photos: Photo[] = [
  {
    id: "1",
    name: "Magia del Lanín",
    price: "$ 15.000",
    image:
      "https://images.pixieset.com/07919117/245afbee4a848ee009ecec304a2370ae-medium.jpg",
  },
  {
    id: "2",
    name: "Capas de Caviahue",
    price: "$ 15.000",
    image:
      "https://images.pixieset.com/07919117/e516ac83cd053115c2c053f965addeda-medium.jpg",
  },
  {
    id: "3",
    name: "En la tormenta",
    price: "$ 18.000",
    image:
      "https://images.pixieset.com/07919117/574a62c87f99608077cdeabf40e648fa-medium.jpg",
  },
  {
    id: "4",
    name: "Místico valle",
    price: "$ 18.000",
    image:
      "https://images.pixieset.com/07919117/9964a90b2ebd5d3820e5ff19db7089a8-medium.jpg",
  },
  {
    id: "5",
    name: "Patagonia rebelde",
    price: "$ 20.000",
    image:
      "https://images.pixieset.com/07919117/f73fe871f2954863a15d362fcd95e71a-medium.jpg",
  },
  {
    id: "6",
    name: "Rahue",
    price: "$ 15.000",
    image:
      "https://images.pixieset.com/07919117/76be541d548a826dc0d5a98c21d63579-medium.jpg",
  },
];
