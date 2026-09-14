import { useEffect, useRef } from "react";
import type { CatalogCategory } from "@/data/catalogData";
import logoEquipamientos from "@/assets/logos/merpro-equipamientos.png";
import logoStudio from "@/assets/logos/merpro-studio.png";
import logoRacing from "@/assets/logos/merpro-racing.png";

interface CatalogCategoryGridProps {
  catalogs: CatalogCategory[];
  onSelectCategory: (categoryId: string) => void;
}

const categoryMeta: Record<string, { logo: string; accent: string; tagline: string; logoClassName?: string }> = {
  taller: {
    logo: logoEquipamientos,
    accent: "EQUIPAMIENTOS",
    tagline: "Taller profesional",
  },
  carros: {
    logo: logoStudio,
    accent: "STUDIO",
    tagline: "Organización & diseño",
    logoClassName: "max-h-4 max-w-[140px] md:max-h-5",
  },
  racing: {
    logo: logoRacing,
    accent: "RACING",
    tagline: "Camionetas & performance",
    logoClassName: "max-h-6 max-w-[170px]",
  },
};

const CatalogCategoryGrid = ({ catalogs, onSelectCategory }: CatalogCategoryGridProps) => {
  const cardsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    cardsRef.current.forEach((el) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            obs.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
      {catalogs.map((catalog, index) => {
        const meta = categoryMeta[catalog.id];
        return (
          <button
            key={catalog.id}
            type="button"
            ref={(el) => { cardsRef.current[index] = el; }}
            onClick={() => onSelectCategory(catalog.id)}
            className="reveal group relative overflow-hidden rounded-sm text-left"
            style={{ transitionDelay: `${index * 0.12}s` }}
          >
            {/* Image */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={catalog.cover}
                alt={catalog.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                width={600}
                height={800}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />

              {/* Top badge */}
              {meta && (
                <div className="absolute top-4 left-4">
                  <span className="inline-block rounded-sm bg-primary/20 border border-primary/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
                    {meta.accent}
                  </span>
                </div>
              )}

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {/* Brand logo */}
                {meta && (
                  <div className="mb-3 h-7 flex items-center">
                    <img
                      src={meta.logo}
                      alt={`MerPro ${meta.accent}`}
                      className={`object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity duration-300 ${
                        meta.logoClassName || "h-full"
                      }`}
                    />
                  </div>
                )}

                <h3 className="font-heading text-3xl text-foreground leading-tight mb-1">
                  {catalog.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 opacity-80">
                  {catalog.subtitle}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="h-px w-0 bg-primary transition-all duration-500 group-hover:w-8" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary translate-x-0 transition-transform duration-300">
                    Ver productos
                  </span>
                  <svg
                    className="h-4 w-4 text-primary translate-x-[-4px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                {/* Bottom accent line */}
                <div className="mt-4 h-px w-full bg-border">
                  <div className="h-px w-0 bg-gradient-primary transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default CatalogCategoryGrid;