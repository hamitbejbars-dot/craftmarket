export type Category = "Ceramics" | "Textile" | "Woodwork" | "Jewelry" | "Candles";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number; // in tenge (KZT)
  maker: string;
  image: string;
  alt: string;
  description: string;
  materials: string;
  badge?: "New" | "Bestseller" | "Limited";
}

export const categories: Category[] = ["Ceramics", "Textile", "Woodwork", "Jewelry", "Candles"];

export const products: Product[] = [
  { id: 1, name: "Speckled Stoneware Mug", category: "Ceramics", price: 6500, maker: "Aigerim Studio", image: "/products/1.svg", alt: "Cream stoneware mug with a dark speckled glaze", description: "Wheel-thrown 300 ml mug with a comfortable handle. Dishwasher and microwave safe.", materials: "Stoneware, food-safe glaze", badge: "Bestseller" },
  { id: 2, name: "Ceramic Flower Vase", category: "Ceramics", price: 14500, maker: "Aigerim Studio", image: "/products/2.svg", alt: "Tall terracotta-colored vase with a narrow neck", description: "Hand-built vase 24 cm tall. Each piece has small natural variations in colour.", materials: "Clay, matte glaze" },
  { id: 3, name: "Serving Bowl Set", category: "Ceramics", price: 18900, maker: "Aigerim Studio", image: "/products/3.svg", alt: "Set of three nested blue ceramic bowls", description: "Three nesting bowls for snacks, salads and sauces.", materials: "Porcelain", badge: "New" },
  { id: 4, name: "Woven Wool Throw", category: "Textile", price: 24000, maker: "Dala Loom", image: "/products/4.svg", alt: "Warm striped wool blanket in earth tones", description: "Soft blanket 130 × 180 cm woven from local sheep wool.", materials: "100% wool", badge: "Limited" },
  { id: 5, name: "Embroidered Linen Pouch", category: "Textile", price: 5200, maker: "Dala Loom", image: "/products/5.svg", alt: "Small linen pouch with a green geometric embroidery", description: "Zipped pouch with traditional-inspired embroidery for cosmetics or stationery.", materials: "Linen, cotton thread" },
  { id: 6, name: "Felt Table Runner", category: "Textile", price: 9800, maker: "Dala Loom", image: "/products/6.svg", alt: "Long grey felt table runner with orange ornament stripes", description: "Hand-felted runner 150 cm long with a stylised ornament.", materials: "Merino wool felt" },
  { id: 7, name: "Oak Cutting Board", category: "Woodwork", price: 11500, maker: "Taiga Wood", image: "/products/7.svg", alt: "Round oak cutting board with a leather strap", description: "Solid oak board treated with food-safe oil. Ages beautifully with use.", materials: "Oak, mineral oil", badge: "Bestseller" },
  { id: 8, name: "Birch Spoon Trio", category: "Woodwork", price: 7400, maker: "Taiga Wood", image: "/products/8.svg", alt: "Three hand-carved light birch wooden spoons", description: "Three carved spoons: cooking, serving and tasting.", materials: "Birch" },
  { id: 9, name: "Walnut Desk Organizer", category: "Woodwork", price: 16800, maker: "Taiga Wood", image: "/products/9.svg", alt: "Dark walnut desk organizer with compartments", description: "Compact organizer for pens, phone and cards.", materials: "Walnut", badge: "New" },
  { id: 10, name: "Silver Ring with Moonstone", category: "Jewelry", price: 21000, maker: "Nomad Silver", image: "/products/10.svg", alt: "Silver ring set with a pale moonstone", description: "Hand-forged ring with a natural moonstone. Available in sizes 15–19.", materials: "Sterling silver 925, moonstone" },
  { id: 11, name: "Beaded Bracelet", category: "Jewelry", price: 4800, maker: "Nomad Silver", image: "/products/11.svg", alt: "Colourful beaded bracelet on a thin cord", description: "Adjustable bracelet made of glass beads and waxed cord.", materials: "Glass beads, waxed cord" },
  { id: 12, name: "Soy Candle — Cedar", category: "Candles", price: 5900, maker: "Ember & Wax", image: "/products/12.svg", alt: "Soy candle in an amber glass jar with a lit flame", description: "Slow-burning soy wax candle with cedar and amber scent, 40 hours.", materials: "Soy wax, cotton wick", badge: "Bestseller" },
  { id: 13, name: "Beeswax Taper Pair", category: "Candles", price: 3600, maker: "Ember & Wax", image: "/products/13.svg", alt: "Pair of yellow beeswax taper candles", description: "Two natural beeswax candles with a light honey aroma.", materials: "Beeswax" },
];
