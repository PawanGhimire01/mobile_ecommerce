import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const collections = [
  { src: "/images/collection1.webp", alt: "Your one-stop shop for affordable smartphones" },
  { src: "/images/collection2.webp", alt: "Galaxy Power" },
];

export default function Home() {
  const featured = products.filter((p) => p.onSale).slice(0, 4);

  return (
    <>
      <HeroCarousel />

      {/* Collection grid */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {collections.map((item) => (
            <Link
              key={item.src}
              to="/products"
              className="group overflow-hidden rounded-2xl shadow transition hover:shadow-lg"
              aria-label={item.alt}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured / On sale */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">On Sale</h2>
            <p className="mt-1 text-sm text-slate-500">Limited-time deals on top picks</p>
          </div>
          <Link
            to="/products?sale=1"
            className="text-sm font-semibold text-brand hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Brand statement */}
      <section className="mx-auto mt-16 w-full max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-extrabold uppercase leading-snug tracking-tight text-brand sm:text-3xl">
          Quality, Affordability, and Service You Can Rely On
        </h2>
        <p className="mt-4 text-sm font-medium uppercase tracking-wide text-slate-500">
          Address: Lamki, Kailali
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Shop Collection
        </Link>
      </section>
    </>
  );
}
