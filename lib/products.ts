export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  details: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: string;
  stock: number;
  colors: string[];
  image: string;
  hoverImage: string;
};

export const products: Product[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    slug: "arc-tote",
    name: "Arc Tote",
    category: "Carry",
    description: "Sculpted everyday carry in soft-grain leather.",
    details: "A structured silhouette with a magnetic closure, interior pocket, and adjustable shoulder strap.",
    price: 12499,
    rating: 4.9,
    reviews: 128,
    badge: "New",
    stock: 24,
    colors: ["#171512", "#c8aa85", "#b73e38"],
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=90",
    hoverImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=90",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    slug: "linen-set",
    name: "Linen Set",
    category: "Wear",
    description: "Relaxed natural layers, tailored for movement.",
    details: "Breathable European linen with a softly structured shirt and easy wide-leg trouser.",
    price: 7799,
    compareAt: 9999,
    rating: 4.8,
    reviews: 84,
    badge: "Limited",
    stock: 18,
    colors: ["#ebe4d5", "#7e8b76", "#222222"],
    image: "https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?auto=format&fit=crop&w=1200&q=90",
    hoverImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=90",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    slug: "rim-glasses",
    name: "Rim Glasses",
    category: "Wear",
    description: "Lightweight architectural frames with UV400 lenses.",
    details: "Hand-finished acetate, steel hinges, and a balanced fit designed for all-day wear.",
    price: 6499,
    rating: 4.9,
    reviews: 204,
    badge: "Best seller",
    stock: 32,
    colors: ["#141414", "#8a633f", "#cfced0"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=90",
    hoverImage: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1200&q=90",
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    slug: "ceramic-duo",
    name: "Ceramic Duo",
    category: "Home",
    description: "Hand-finished stoneware for quiet morning rituals.",
    details: "A tactile pair of wheel-thrown cups with a satin glaze. Dishwasher and microwave safe.",
    price: 5499,
    rating: 4.7,
    reviews: 61,
    badge: "Studio",
    stock: 15,
    colors: ["#e5ded0", "#789386", "#34312e"],
    image: "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=1200&q=90",
    hoverImage: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=90",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
