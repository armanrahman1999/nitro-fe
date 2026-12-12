export const products = [
  { id: "cng", accent: "#ffb432", name: "Nitro CNG", cost: 10.58, attribute: "High Intensity", image: "/hero/nitro-cng.png", size: "small",
    artwork: "An amber flash surrounds the bolt, with a gold finish on the lettering." },
  { id: "red", accent: "#fa524b", name: "Nitro Red", cost: 11, attribute: "High Intensity", image: "/hero/nitro-red.png", size: "medium",
    artwork: "A white-hot center cuts through a red burst on the black can." },
  { id: "green", accent: "#e0e600", name: "Nitro Green", cost: 12, attribute: "High Intensity", image: "/hero/nitro-green.png", size: "large",
    artwork: "The lime bolt and matching lettering carry the signature colour of NITRO." },
  { id: "sky", accent: "#43d9fa", name: "Nitro Sky", cost: 11, attribute: "High Intensity", image: "/hero/nitro-sky.png", size: "medium",
    artwork: "Bright cyan traces the edges of the bolt and the lettering below it." },
  { id: "blue", accent: "#9488ff", name: "Nitro Blue", cost: 10.58, attribute: "High Intensity", image: "/hero/nitro-blue.png", size: "small",
    artwork: "Blue-violet light surrounds the bolt, the darker of the two blue designs." },
] as const;

export type Product = (typeof products)[number];

export function formatPrice(cost: number) {
  return `$${cost.toFixed(2)}`;
}

export function findEdition(id: string) {
  return products.find((product) => product.id === id);
}
