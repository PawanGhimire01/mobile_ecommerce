import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatNpr, getProduct, products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/ProductImage";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = id ? getProduct(id) : undefined;

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
        <Link
          to="/products"
          className="mt-4 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white"
        >
          Back to products
        </Link>
      </div>
    );
  }

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAdd = () => {
    add(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <nav className="mb-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-brand">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-brand">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <ProductImage
          product={product}
          className="aspect-square w-full rounded-2xl"
        />

        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
            {product.brand}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">{product.name}</h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-amber-500">
            <span>★</span>
            <span className="font-medium text-slate-600">{product.rating}</span>
            <span className="text-slate-400">({product.reviews} reviews)</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-brand">
              {formatNpr(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {formatNpr(product.oldPrice)}
                </span>
                <span className="rounded-full bg-red-100 px-2.5 py-1 text-sm font-bold text-red-600">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-2 text-sm font-medium">
            {product.inStock ? (
              <span className="text-green-600">● In stock</span>
            ) : (
              <span className="text-red-500">● Out of stock</span>
            )}
          </p>

          <p className="mt-4 leading-7 text-slate-600">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            {product.specs.map((spec) => (
              <div key={spec.label} className="rounded-lg bg-slate-50 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-400">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-800">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Quantity + actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-lg border border-slate-300">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-lg text-slate-600 hover:text-brand"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-2 text-lg text-slate-600 hover:text-brand"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAdd}
              className="rounded-lg bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {added ? "Added ✓" : product.inStock ? "Add to Cart" : "Sold Out"}
            </button>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                add(product.id, qty);
                navigate("/cart");
              }}
              className="rounded-lg border border-brand px-8 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-300"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-slate-900">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
