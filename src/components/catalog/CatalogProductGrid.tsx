import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { CatalogCategory, Product } from "@/data/catalogData";
import { formatPrice, getProductLowestPrice } from "@/lib/catalog";
import logoEquipamientos from "@/assets/logos/merpro-equipamientos.png";
import logoStudio from "@/assets/logos/merpro-studio.png";
import logoRacing from "@/assets/logos/merpro-racing.png";
import catalogTallerImg from "@/assets/catalog-taller.jpg";
import catalogCarrosImg from "@/assets/catalog-studio.png";
import catalogCamionetaImg from "@/assets/catalog-camioneta.jpg";

interface CatalogProductGridProps {
  category: CatalogCategory;
  onBack: () => void;
  onOpenProduct: (product: Product) => void;
}

interface ProductCardProps {
  product: Product;
  index: number;
  onOpen: () => void;
}

// Identity map per category
const categoryIdentity: Record<string, {
  logo: string;
  bannerImage: string;
  accent: string;
  description: string;
  logoClassName?: string;
}> = {
  taller: {
    logo: logoEquipamientos,
    bannerImage: catalogTallerImg,
    accent: "MerPro Equipamientos",
    description: "Soluciones robustas y confiables fabricadas con corte láser y pintura al horno, diseñadas para elevar la productividad de cualquier taller profesional.",
  },
  carros: {
    logo: logoStudio,
    bannerImage: catalogCarrosImg,
    accent: "MerPro Studio",
    description: "Organización y movilidad para tu espacio de trabajo.",
    logoClassName: "max-h-5 md:max-h-6 max-w-[180px]",
  },
  racing: {
    logo: logoRacing,
    bannerImage: catalogCamionetaImg,
    accent: "MerPro Racing",
    description: "Separadores, enganches y accesorios de alto rendimiento para camionetas, pensados para potenciar estilo, seguridad y personalización.",
    logoClassName: "max-h-7 md:max-h-8 max-w-[200px]",
  },
};

const ProductCard = ({ product, index, onOpen }: ProductCardProps) => {
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const hasMultiple = images.length > 1;
  const [current, setCurrent] = useState(0);
  const lowestPrice = formatPrice(getProductLowestPrice(product));
  const cardRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = window.setTimeout(() => {
      images.slice(1).forEach((src) => {
        if (src) { const img = new Image(); img.src = src; }
      });
    }, 600);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  // Scroll reveal
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add("is-visible"); obs.disconnect(); }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((i) => (i - 1 + images.length) % images.length);
  };
  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((i) => (i + 1) % images.length);
  };

  return (
    <button
      type="button"
      ref={cardRef}
      onClick={onOpen}
      className="reveal group rounded-sm border border-border bg-card overflow-hidden text-left transition-all duration-300 hover:border-primary/40 hover:shadow-glow"
      style={{ transitionDelay: `${index * 0.04}s` }}
    >
      <div className="relative aspect-square overflow-hidden bg-background">
        <img
          src={images[current]}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={512}
          height={512}
        />

        {hasMultiple && (
          <>
            <span
              role="button"
              tabIndex={0}
              onClick={goPrev}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); setCurrent((i) => (i - 1 + images.length) % images.length); }
              }}
              aria-label="Imagen anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm opacity-0 transition-all hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </span>
            <span
              role="button"
              tabIndex={0}
              onClick={goNext}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); setCurrent((i) => (i + 1) % images.length); }
              }}
              aria-label="Imagen siguiente"
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm opacity-0 transition-all hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </span>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, idx) => (
                <span key={idx} className={`h-1.5 w-1.5 rounded-full transition-colors ${idx === current ? "bg-primary" : "bg-foreground/30"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-5">
        {product.note ? (
          <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">{product.note}</span>
        ) : null}
        <h4 className="mb-1 font-heading text-2xl text-foreground">{product.name}</h4>
        <p className="mb-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">{product.description.split('\n')[0]}</p>

        {product.variants.length === 1 ? (
          <p className="font-heading text-xl text-primary">{product.variants[0].price}</p>
        ) : (
          <p className="text-xs text-muted-foreground">
            {product.variants.length} variantes — desde <span className="font-semibold text-primary">{lowestPrice}</span>
          </p>
        )}

        <div className="mt-3 flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Ver detalle <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </button>
  );
};

const CategoryBanner = ({ category, onBack }: { category: CatalogCategory; onBack: () => void }) => {
  const identity = categoryIdentity[category.id];
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    // Trigger animation on mount
    requestAnimationFrame(() => el.classList.add("is-visible"));
  }, [category.id]);

  return (
    <div
      ref={bannerRef}
      className="reveal relative mb-12 overflow-hidden rounded-sm"
    >
      {/* Banner background */}
      {identity && (
        <div className="relative h-48 md:h-64 overflow-hidden">
          <img
            src={identity.bannerImage}
            alt={category.title}
            className="h-full w-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />

          {/* Banner content */}
          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-10">
            <div className="mb-3 h-8 md:h-10 flex items-center">
              <img
                src={identity.logo}
                alt={identity.accent}
                className={`object-contain brightness-0 invert ${identity.logoClassName || "h-full"}`}
              />
            </div>
            <h3 className="font-heading text-3xl md:text-5xl text-foreground mb-2">
              {category.title}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed">
              {identity.description}
            </p>
            <div className="mt-4 h-px w-16 bg-gradient-primary" />
          </div>
        </div>
      )}

      {/* Top bar: title + back button when no identity */}
      {!identity && (
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between mb-10">
          <div>
            <h3 className="font-heading text-4xl text-foreground">{category.title}</h3>
            <p className="mt-1 text-muted-foreground">{category.subtitle}</p>
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={onBack}
            className="h-12 border border-primary/30 px-5 text-sm tracking-[0.2em] uppercase text-foreground shadow-glow"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a categorías
          </Button>
        </div>
      )}
    </div>
  );
};

const CatalogProductGrid = ({ category, onBack, onOpenProduct }: CatalogProductGridProps) => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener("catalogs-updated", handleUpdate);
    return () => window.removeEventListener("catalogs-updated", handleUpdate);
  }, []);

  return (
    <div className="mx-auto max-w-6xl animate-fade-in">
      <CategoryBanner category={category} onBack={onBack} />

      {/* Back button below banner */}
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {category.products.length} productos disponibles
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={onBack}
          className="h-10 border border-primary/30 px-5 text-sm tracking-[0.2em] uppercase text-foreground shadow-glow"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {category.products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onOpen={() => onOpenProduct(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default CatalogProductGrid;
