import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

type SortKey = "newest" | "price-asc" | "price-desc" | "rating";

const allBrands = Array.from(new Set(products.map((p) => p.brand))).sort();
const maxPrice = Math.max(...products.map((p) => p.price));

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const saleOnly = searchParams.get("sale") === "1";

  const [brands, setBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxFilter, setMaxFilter] = useState(maxPrice);
  const [sort, setSort] = useState<SortKey>("newest");
  const [query, setQuery] = useState("");

  const toggleBrand = (brand: string) =>
    setBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );

  const filtered = useMemo(() => {
    let list = products.slice();

    if (categoryParam) list = list.filter((p) => p.category === categoryParam);
    if (saleOnly) list = list.filter((p) => p.onSale);
    if (brands.length) list = list.filter((p) => brands.includes(p.brand));
    if (inStockOnly) list = list.filter((p) => p.inStock);
    list = list.filter((p) => p.price <= maxFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break; // "newest" = catalog order
    }
    return list;
  }, [categoryParam, saleOnly, brands, inStockOnly, maxFilter, query, sort]);

  const clearAll = () => {
    setBrands([]);
    setInStockOnly(false);
    setMaxFilter(maxPrice);
    setQuery("");
    setSearchParams({});
  };

  const heading = saleOnly
    ? "Sale"
    : categoryParam
    ? categoryParam
    : "All Products";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">{heading}</h1>
      <p className="mt-1 text-sm text-slate-500">{filtered.length} products</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar filters */}
        <aside className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Search
            </label>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Brand</h3>
            <div className="space-y-1.5">
              {allBrands.map((brand) => (
                <label
                  key={brand}
                  className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
                >
                  <input
                    type="checkbox"
                    checked={brands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="h-4 w-4 accent-[#16357e]"
                  />
                  {brand}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">
              Max Price
            </h3>
            <input
              type="range"
              min={0}
              max={maxPrice}
              step={1000}
              value={maxFilter}
              onChange={(e) => setMaxFilter(Number(e.target.value))}
              className="w-full accent-[#16357e]"
            />
            <p className="mt-1 text-sm text-slate-500">
              Up to Rs. {maxFilter.toLocaleString("en-IN")}
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 accent-[#16357e]"
            />
            In stock only
          </label>

          <button
            type="button"
            onClick={clearAll}
            className="text-sm font-medium text-brand hover:underline"
          >
            Clear all filters
          </button>
        </aside>

        {/* Results */}
        <div>
          <div className="mb-4 flex items-center justify-end">
            <label className="mr-2 text-sm text-slate-500">Sort by</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 py-20 text-center text-slate-500">
              No products match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
