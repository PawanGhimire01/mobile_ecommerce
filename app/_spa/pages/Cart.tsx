import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatNpr } from "../data/products";
import ProductImage from "../components/ProductImage";

export default function Cart() {
  const { detailed, subtotal, setQty, remove, clear } = useCart();

  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="mt-2 text-slate-500">Add some products to get started.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const shipping = subtotal > 100000 ? 0 : 200;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Your Cart</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Items */}
        <div className="space-y-4">
          {detailed.map(({ product, qty }) => (
            <div
              key={product.id}
              className="flex gap-4 rounded-xl border border-slate-200 p-4"
            >
              <Link to={`/products/${product.id}`} className="shrink-0">
                <ProductImage
                  product={product}
                  className="h-24 w-24 rounded-lg"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      {product.brand}
                    </p>
                    <Link
                      to={`/products/${product.id}`}
                      className="font-semibold text-slate-800 hover:text-brand"
                    >
                      {product.name}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(product.id)}
                    className="text-sm text-slate-400 hover:text-red-500"
                    aria-label={`Remove ${product.name}`}
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-lg border border-slate-300">
                    <button
                      type="button"
                      onClick={() => setQty(product.id, qty - 1)}
                      className="px-3 py-1 text-slate-600 hover:text-brand"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(product.id, qty + 1)}
                      className="px-3 py-1 text-slate-600 hover:text-brand"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-bold text-brand">
                    {formatNpr(product.price * qty)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={clear}
            className="text-sm font-medium text-slate-500 hover:text-red-500"
          >
            Clear cart
          </button>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Subtotal</dt>
              <dd className="font-medium text-slate-800">{formatNpr(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Shipping</dt>
              <dd className="font-medium text-slate-800">
                {shipping === 0 ? "Free" : formatNpr(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
              <dt className="font-bold text-slate-900">Total</dt>
              <dd className="font-bold text-brand">
                {formatNpr(subtotal + shipping)}
              </dd>
            </div>
          </dl>

          <a
            href="https://wa.me/9779815668958"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-lg bg-brand py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Checkout via WhatsApp
          </a>
          <Link
            to="/products"
            className="mt-3 block text-center text-sm font-medium text-brand hover:underline"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
