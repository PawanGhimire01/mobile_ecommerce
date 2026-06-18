import type { Product } from "../data/products";

// Renders a self-contained branded placeholder for a product (no external
// image assets needed — keeps the app fully static).
export default function ProductImage({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const [from, to] = product.gradient;
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {/* Phone silhouette */}
      <div className="relative h-3/5 aspect-[9/19] rounded-[14%] bg-black/25 ring-2 ring-white/30 shadow-xl">
        <div className="absolute left-1/2 top-2 h-1 w-8 -translate-x-1/2 rounded-full bg-white/40" />
        <div className="absolute right-2 top-3 h-5 w-5 rounded-md bg-white/15" />
      </div>
      <span className="absolute bottom-2 left-3 text-xs font-semibold uppercase tracking-wider text-white/85">
        {product.brand}
      </span>
    </div>
  );
}
