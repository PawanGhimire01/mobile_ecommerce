import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const slides = [
  { src: "/images/hero1.webp", alt: "Looking for a new phone? iPhone 17 Pro" },
  { src: "/images/hero2.webp", alt: "Samsung Galaxy S26 Series — Galaxy AI" },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    []
  );

  useEffect(() => {
    const id = setInterval(() => go(index + 1), 5000);
    return () => clearInterval(id);
  }, [index, go]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide) => (
            <button
              key={slide.src}
              onClick={() => navigate("/products")}
              className="relative w-full shrink-0"
              aria-label={slide.alt}
            >
              <img src={slide.src} alt={slide.alt} className="h-auto w-full object-cover" />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/80 p-2 text-brand shadow transition hover:bg-white sm:flex"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/80 p-2 text-brand shadow transition hover:bg-white sm:flex"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </button>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
