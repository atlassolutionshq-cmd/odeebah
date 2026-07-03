import { Product } from "@/types";

const products: Product[] = [
  {
    id: "1",
    slug: "elegant-lawn-kurti",
    name: "Elegant Lawn Kurti",
    price: 4500,
    compareAtPrice: 5500,
    images: [
      "https://placehold.co/600x800/e2d5c4/333333?text=Lawn+Kurti+1",
      "https://placehold.co/600x800/d4c4b0/333333?text=Lawn+Kurti+2",
    ],
    category: "Kurtis",
    collection: "summer-edit",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#f5f0eb" },
      { name: "Blue", hex: "#7ba0b8" },
    ],
    description:
      "A lightweight, breathable lawn kurti perfect for summer days. Features intricate embroidery along the neckline and cuffs, with a relaxed fit that drapes elegantly.",
    isNewArrival: true,
    inStock: true,
  },
  {
    id: "2",
    slug: "chiffon-dupatta-set",
    name: "Chiffon Dupatta Set",
    price: 6800,
    images: [
      "https://placehold.co/600x800/e8d8cc/333333?text=Dupatta+Set+1",
      "https://placehold.co/600x800/d8c8b8/333333?text=Dupatta+Set+2",
    ],
    category: "Sets",
    collection: "formal-wear",
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Dusty Rose", hex: "#c9a9a0" },
      { name: "Teal", hex: "#3d6b6b" },
    ],
    description:
      "A stunning chiffon dupatta set with delicate floral detailing. The ensemble includes a tailored shalwar and a flowing dupatta for an effortlessly graceful look.",
    isNewArrival: true,
    inStock: true,
  },
  {
    id: "3",
    slug: "linen-trouser-pant",
    name: "Linen Trouser Pant",
    price: 3200,
    images: [
      "https://placehold.co/600x800/d4cfc5/333333?text=Linen+Pant+1",
      "https://placehold.co/600x800/c4bfb5/333333?text=Linen+Pant+2",
    ],
    category: "Bottoms",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Beige", hex: "#d4cfc5" },
      { name: "Black", hex: "#2d2d2d" },
    ],
    description:
      "Crisp linen trousers with a straight-leg cut and elasticated waistband for comfort. A versatile wardrobe staple that pairs beautifully with any top.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "4",
    slug: "embroidered-cotton-suit",
    name: "Embroidered Cotton Suit",
    price: 5900,
    compareAtPrice: 7200,
    images: [
      "https://placehold.co/600x800/e0d0c0/333333?text=Cotton+Suit+1",
      "https://placehold.co/600x800/d0c0b0/333333?text=Cotton+Suit+2",
    ],
    category: "Suits",
    collection: "essentials",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Mint", hex: "#b5c8b5" },
      { name: "Lavender", hex: "#b5a8c8" },
    ],
    description:
      "A hand-embroidered cotton suit featuring traditional craftsmanship with a modern silhouette. The fabric is soft, breathable, and ideal for all-day wear.",
    isNewArrival: true,
    inStock: true,
  },
  {
    id: "5",
    slug: "silk-formal-trousers",
    name: "Silk Formal Trousers",
    price: 4900,
    images: [
      "https://placehold.co/600x800/c8c0b8/333333?text=Silk+Trouser+1",
      "https://placehold.co/600x800/b8b0a8/333333?text=Silk+Trouser+2",
    ],
    category: "Bottoms",
    collection: "formal-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#f0ece4" },
      { name: "Charcoal", hex: "#4a4a4a" },
    ],
    description:
      "Luxurious silk-blend trousers with a wide-leg silhouette. Perfect for formal occasions, these trousers offer a sophisticated drape and a smooth, polished finish.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "6",
    slug: "printed-maxi-dress",
    name: "Printed Maxi Dress",
    price: 5500,
    images: [
      "https://placehold.co/600x800/dcc8b8/333333?text=Maxi+Dress+1",
      "https://placehold.co/600x800/ccb8a8/333333?text=Maxi+Dress+2",
    ],
    category: "Dresses",
    collection: "summer-edit",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Terracotta", hex: "#c8795a" },
      { name: "Navy", hex: "#1a2a3a" },
    ],
    description:
      "A flowing maxi dress with an all-over floral print. Features a modest neckline, full-length sleeves, and a gentle A-line cut that flatters every body type.",
    isNewArrival: true,
    inStock: true,
  },
  {
    id: "7",
    slug: "khaddar-winter-suit",
    name: "Khaddar Winter Suit",
    price: 6200,
    compareAtPrice: 7500,
    images: [
      "https://placehold.co/600x800/b8a898/333333?text=Khaddar+Suit+1",
      "https://placehold.co/600x800/a89888/333333?text=Khaddar+Suit+2",
    ],
    category: "Suits",
    collection: "essentials",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Olive", hex: "#6b7355" },
      { name: "Burgundy", hex: "#6b2d3a" },
    ],
    description:
      "A warm khaddar suit with detailed threadwork on the neckline and hem. The thick, woven fabric makes it ideal for cooler months without compromising on style.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "8",
    slug: "organza-lehenga",
    name: "Organza Lehenga",
    price: 12500,
    compareAtPrice: 15000,
    images: [
      "https://placehold.co/600x800/e8d0c0/333333?text=Lehenga+1",
      "https://placehold.co/600x800/d8c0b0/333333?text=Lehenga+2",
    ],
    category: "Formal",
    collection: "formal-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gold", hex: "#c8a84e" },
      { name: "Emerald", hex: "#2d6b4a" },
    ],
    description:
      "A breathtaking organza lehenga with intricate zardozi embroidery. The lightweight fabric creates a dreamy silhouette, perfect for weddings and festive celebrations.",
    isNewArrival: true,
    inStock: true,
  },
  {
    id: "9",
    slug: "cotton-tote-bag",
    name: "Cotton Tote Bag",
    price: 1200,
    images: [
      "https://placehold.co/600x800/d4cfc0/333333?text=Tote+Bag+1",
      "https://placehold.co/600x800/c4bfb0/333333?text=Tote+Bag+2",
    ],
    category: "Accessories",
    sizes: ["One Size"],
    colors: [
      { name: "Natural", hex: "#d4cfc0" },
      { name: "Black", hex: "#2d2d2d" },
    ],
    description:
      "A spacious cotton tote bag with reinforced stitching and a minimalist Odeebah print. Ideal for daily errands or as a chic carry-all.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "10",
    slug: "modal-camisole-top",
    name: "Modal Camisole Top",
    price: 2800,
    images: [
      "https://placehold.co/600x800/e0d8d0/333333?text=Camisole+Top+1",
      "https://placehold.co/600x800/d0c8c0/333333?text=Camisole+Top+2",
    ],
    category: "Tops",
    collection: "essentials",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sand", hex: "#d0c0a8" },
      { name: "Slate", hex: "#5a6070" },
    ],
    description:
      "A silky modal camisole with adjustable spaghetti straps and a subtle V-neck. Layer it under blazers or wear it solo — it is an everyday essential.",
    isNewArrival: true,
    inStock: true,
  },
  {
    id: "11",
    slug: "wool-blend-scarf",
    name: "Wool Blend Scarf",
    price: 2200,
    images: [
      "https://placehold.co/600x800/b8a898/333333?text=Scarf+1",
      "https://placehold.co/600x800/a89888/333333?text=Scarf+2",
    ],
    category: "Accessories",
    sizes: ["One Size"],
    colors: [
      { name: "Camel", hex: "#c8945a" },
      { name: "Grey", hex: "#8a8a8a" },
    ],
    description:
      "A soft wool-blend scarf with fringed edges. Adds a layer of warmth and sophistication to any winter outfit.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "12",
    slug: "palazzo-kurta-set",
    name: "Palazzo Kurta Set",
    price: 7200,
    compareAtPrice: 8500,
    images: [
      "https://placehold.co/600x800/e0ccb8/333333?text=Palazzo+Set+1",
      "https://placehold.co/600x800/d0bcb0/333333?text=Palazzo+Set+2",
    ],
    category: "Sets",
    collection: "summer-edit",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Peach", hex: "#e8b8a0" },
      { name: "Sky Blue", hex: "#8ab8c8" },
    ],
    description:
      "A coordinated palazzo kurta set in a lightweight fabric. The wide-legged palazzo pants complement the tailored kurta for a polished yet comfortable ensemble.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "13",
    slug: "cotton-shirt-dress",
    name: "Cotton Shirt Dress",
    price: 4800,
    images: [
      "https://placehold.co/600x800/d4c8b8/333333?text=Shirt+Dress+1",
      "https://placehold.co/600x800/c4b8a8/333333?text=Shirt+Dress+2",
    ],
    category: "Dresses",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Striped Blue", hex: "#8a9aa8" },
    ],
    description:
      "A button-down shirt dress in a soft cotton poplin. Features a collared neckline, a belted waist, and a hem that hits just above the ankle.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "14",
    slug: "jacquard-waistcoat",
    name: "Jacquard Waistcoat",
    price: 3900,
    images: [
      "https://placehold.co/600x800/c0a898/333333?text=Waistcoat+1",
      "https://placehold.co/600x800/b09888/333333?text=Waistcoat+2",
    ],
    category: "Tops",
    collection: "formal-wear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Bronze", hex: "#a87840" },
      { name: "Black", hex: "#2d2d2d" },
    ],
    description:
      "A jacquard-woven waistcoat with a tailored fit and delicate button details. Wear it over a kurta or a blouse for an instant polish.",
    isNewArrival: false,
    inStock: true,
  },
  {
    id: "15",
    slug: "modal-pajama-set",
    name: "Modal Pajama Set",
    price: 3600,
    images: [
      "https://placehold.co/600x800/d0ccc0/333333?text=Pajama+Set+1",
      "https://placehold.co/600x800/c0bcb0/333333?text=Pajama+Set+2",
    ],
    category: "Suits",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Dusty Pink", hex: "#d0a8a0" },
      { name: "Mauve", hex: "#a890a0" },
    ],
    description:
      "A two-piece modal pajama set with a relaxed-fit top and matching straight-leg pants. Supremely soft and breathable for lounging or sleeping.",
    isNewArrival: true,
    inStock: true,
  },
];

export const collections = [
  {
    slug: "summer-edit",
    name: "Summer Edit",
    image: "https://placehold.co/800x1000/d4c4b0/333333?text=Summer+Edit",
    description: "Light, breathable pieces for warm days.",
  },
  {
    slug: "formal-wear",
    name: "Formal Wear",
    image: "https://placehold.co/800x1000/c0a898/333333?text=Formal+Wear",
    description: "Sophisticated silhouettes for special occasions.",
  },
  {
    slug: "essentials",
    name: "Essentials",
    image: "https://placehold.co/800x1000/a89888/333333?text=Essentials",
    description: "Versatile staples for every wardrobe.",
  },
];

export const categories = [
  {
    slug: "kurtis",
    name: "Kurtis",
    image: "https://placehold.co/600x700/e2d5c4/333333?text=Kurtis",
  },
  {
    slug: "suits",
    name: "Suits",
    image: "https://placehold.co/600x700/e0d0c0/333333?text=Suits",
  },
  {
    slug: "dresses",
    name: "Dresses",
    image: "https://placehold.co/600x700/dcc8b8/333333?text=Dresses",
  },
  {
    slug: "bottoms",
    name: "Bottoms",
    image: "https://placehold.co/600x700/d4cfc5/333333?text=Bottoms",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter((p) => p.collection === collection);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNewArrival);
}

export function getCategories(): string[] {
  return [...new Set(products.map((p) => p.category))];
}

export function getCollections(): string[] {
  return [...new Set(products.map((p) => p.collection).filter(Boolean))] as string[];
}

export function getUniqueSizes(): string[] {
  return [...new Set(products.flatMap((p) => p.sizes))];
}

export function getUniqueColors(): { name: string; hex: string }[] {
  const map = new Map<string, string>();
  products.flatMap((p) => p.colors).forEach((c) => map.set(c.name, c.hex));
  return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
}

export function getMinPrice(): number {
  return Math.min(...products.map((p) => p.price));
}

export function getMaxPrice(): number {
  return Math.max(...products.map((p) => p.price));
}

export default products;
