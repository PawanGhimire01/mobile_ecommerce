// Static, local product catalog (no API fetching — per requirements).
// Images are rendered as branded gradient placeholders so the app stays
// fully self-contained.

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: "Phones" | "Accessories";
  price: number; // NPR
  oldPrice?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  onSale: boolean;
  gradient: [string, string];
  description: string;
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro",
    brand: "Apple",
    category: "Phones",
    price: 215000,
    oldPrice: 235000,
    rating: 4.9,
    reviews: 128,
    inStock: true,
    onSale: true,
    gradient: ["#1d4ed8", "#f97316"],
    description:
      "The most advanced iPhone yet. A19 Pro chip, titanium design, and a pro camera system built for low-light brilliance.",
    specs: [
      { label: "Display", value: "6.3\" Super Retina XDR" },
      { label: "Chip", value: "A19 Pro" },
      { label: "Storage", value: "256GB" },
      { label: "Camera", value: "48MP Triple" },
    ],
  },
  {
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra",
    brand: "Samsung",
    category: "Phones",
    price: 198000,
    oldPrice: 219000,
    rating: 4.8,
    reviews: 96,
    inStock: true,
    onSale: true,
    gradient: ["#6d28d9", "#1e293b"],
    description:
      "Galaxy AI on the edge. A stunning display, S-Pen productivity, and a 200MP camera that captures every detail.",
    specs: [
      { label: "Display", value: "6.9\" Dynamic AMOLED" },
      { label: "Chip", value: "Snapdragon 8 Elite" },
      { label: "Storage", value: "512GB" },
      { label: "Camera", value: "200MP Quad" },
    ],
  },
  {
    id: "oppo-find-x9",
    name: "Oppo Find X9",
    brand: "Oppo",
    category: "Phones",
    price: 132000,
    rating: 4.6,
    reviews: 54,
    inStock: true,
    onSale: false,
    gradient: ["#0ea5e9", "#bfdbfe"],
    description:
      "Flagship Hasselblad cameras in a sleek, lightweight body. All-day battery with 100W fast charging.",
    specs: [
      { label: "Display", value: "6.7\" LTPO AMOLED" },
      { label: "Chip", value: "Dimensity 9400" },
      { label: "Storage", value: "256GB" },
      { label: "Camera", value: "50MP Hasselblad" },
    ],
  },
  {
    id: "redmi-note-14-pro",
    name: "Redmi Note 14 Pro",
    brand: "Xiaomi",
    category: "Phones",
    price: 42000,
    oldPrice: 49000,
    rating: 4.5,
    reviews: 210,
    inStock: true,
    onSale: true,
    gradient: ["#f97316", "#1e293b"],
    description:
      "Big on value. A crisp 120Hz display, a dependable 5100mAh battery, and a capable 200MP main camera.",
    specs: [
      { label: "Display", value: "6.67\" 120Hz AMOLED" },
      { label: "Chip", value: "Dimensity 7300" },
      { label: "Storage", value: "128GB" },
      { label: "Camera", value: "200MP Triple" },
    ],
  },
  {
    id: "oneplus-13",
    name: "OnePlus 13",
    brand: "OnePlus",
    category: "Phones",
    price: 118000,
    oldPrice: 129000,
    rating: 4.7,
    reviews: 67,
    inStock: true,
    onSale: true,
    gradient: ["#065f46", "#0f172a"],
    description:
      "Flagship speed with the Snapdragon 8 Elite, a 6000mAh battery, and Hasselblad-tuned cameras.",
    specs: [
      { label: "Display", value: "6.82\" 120Hz LTPO" },
      { label: "Chip", value: "Snapdragon 8 Elite" },
      { label: "Storage", value: "256GB" },
      { label: "Camera", value: "50MP Triple" },
    ],
  },
  {
    id: "vivo-v50",
    name: "Vivo V50",
    brand: "Vivo",
    category: "Phones",
    price: 58000,
    rating: 4.4,
    reviews: 39,
    inStock: true,
    onSale: false,
    gradient: ["#1d4ed8", "#a5b4fc"],
    description:
      "ZEISS portrait cameras, a slim curved display, and a huge 6000mAh battery for creators.",
    specs: [
      { label: "Display", value: "6.78\" AMOLED" },
      { label: "Chip", value: "Snapdragon 7 Gen 3" },
      { label: "Storage", value: "256GB" },
      { label: "Camera", value: "50MP ZEISS" },
    ],
  },
  {
    id: "realme-gt-7",
    name: "Realme GT 7",
    brand: "Realme",
    category: "Phones",
    price: 72000,
    oldPrice: 79000,
    rating: 4.5,
    reviews: 51,
    inStock: false,
    onSale: true,
    gradient: ["#facc15", "#1e293b"],
    description:
      "Performance-first flagship with a 7000mAh battery and 120W fast charging that lasts for days.",
    specs: [
      { label: "Display", value: "6.78\" 144Hz AMOLED" },
      { label: "Chip", value: "Dimensity 9400e" },
      { label: "Storage", value: "256GB" },
      { label: "Camera", value: "50MP Sony IMX" },
    ],
  },
  {
    id: "fast-charger-65w",
    name: "65W GaN Fast Charger",
    brand: "pawan",
    category: "Accessories",
    price: 2800,
    oldPrice: 3500,
    rating: 4.7,
    reviews: 73,
    inStock: true,
    onSale: true,
    gradient: ["#16357e", "#c6f53f"],
    description:
      "Compact GaN charger with dual USB-C and USB-A. Charges your phone, tablet, and laptop at full speed.",
    specs: [
      { label: "Output", value: "65W Max" },
      { label: "Ports", value: "2x USB-C, 1x USB-A" },
      { label: "Tech", value: "GaN II" },
      { label: "Warranty", value: "1 Year" },
    ],
  },
  {
    id: "wireless-earbuds-pro",
    name: "Wireless Earbuds Pro",
    brand: "pawan",
    category: "Accessories",
    price: 4500,
    rating: 4.4,
    reviews: 41,
    inStock: true,
    onSale: false,
    gradient: ["#0f172a", "#38bdf8"],
    description:
      "Active noise cancellation, 36-hour battery with the case, and crystal-clear calls on the go.",
    specs: [
      { label: "ANC", value: "Hybrid -42dB" },
      { label: "Battery", value: "36h w/ case" },
      { label: "Bluetooth", value: "5.4" },
      { label: "Rating", value: "IPX5" },
    ],
  },
  {
    id: "tempered-glass-pack",
    name: "Tempered Glass (3-Pack)",
    brand: "Pawan",
    category: "Accessories",
    price: 900,
    oldPrice: 1200,
    rating: 4.6,
    reviews: 158,
    inStock: true,
    onSale: true,
    gradient: ["#64748b", "#e2e8f0"],
    description:
      "9H hardness, edge-to-edge protection with an oleophobic coating. Bubble-free install kit included.",
    specs: [
      { label: "Hardness", value: "9H" },
      { label: "Coverage", value: "Full Edge" },
      { label: "Pack", value: "3 pieces" },
      { label: "Coating", value: "Oleophobic" },
    ],
  },
  {
    id: "powerbank-20000",
    name: "20000mAh Power Bank",
    brand: "Pawan",
    category: "Accessories",
    price: 3200,
    rating: 4.5,
    reviews: 88,
    inStock: false,
    onSale: false,
    gradient: ["#1e293b", "#22d3ee"],
    description:
      "High-capacity power bank with 22.5W PD fast charging and a digital battery display. Travel-ready.",
    specs: [
      { label: "Capacity", value: "20000mAh" },
      { label: "Output", value: "22.5W PD" },
      { label: "Ports", value: "USB-C + 2 USB-A" },
      { label: "Display", value: "Digital %" },
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const formatNpr = (n: number) =>
  "Rs. " + n.toLocaleString("en-IN");
