import { Link } from "react-router-dom";
import { formatNpr, type Product } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-lg">
      <Link to={`/products/${product.id}`} className="relative block">
        <ProductImage product={product} className="aspect-square w-full" />
        {product.onSale && discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
        {!product.inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white">
            Out of Stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {product.brand}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="mt-1 line-clamp-2 font-semibold text-slate-800 hover:text-brand"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center gap-1 text-xs text-amber-500">
          <span>★</span>
          <span className="font-medium text-slate-600">{product.rating}</span>
          <span className="text-slate-400">({product.reviews})</span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-brand">
              {formatNpr(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-slate-400 line-through">
                {formatNpr(product.oldPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => add(product.id)}
            className="mt-3 w-full rounded-lg bg-brand py-2 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {product.inStock ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </div>
  );
}
