import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, MessageCircle, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/catalogData";
import { buildProductInquiryMessage, buildWhatsAppUrl, type ProductAccessory } from "@/lib/catalog";
import logoEquipamientos from "@/assets/logos/merpro-equipamientos.png";
import logoStudio from "@/assets/logos/merpro-studio.png";
import logoRacing from "@/assets/logos/merpro-racing.png";

interface CatalogProductDetailProps {
  categoryId: string;
  categoryTitle: string;
  product: Product;
  onBack: () => void;
}

const categoryLogoMap: Record<string, string> = {
  taller: logoEquipamientos,
  carros: logoStudio,
  racing: logoRacing,
};

// The hair dryer accessory — only shown for the "carros" category
const HAIR_DRYER_ACCESSORY: ProductAccessory = {
  name: "Secador de pelo",
  price: "$25.000",
};

const CatalogProductDetail = ({ categoryId, categoryTitle, product, onBack }: CatalogProductDetailProps) => {
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const [currentImage, setCurrentImage] = useState(0);
  const [hairDryerSelected, setHairDryerSelected] = useState(false);

  const showHairDryer = categoryId === "carros";

  const activeAccessory = showHairDryer && hairDryerSelected ? HAIR_DRYER_ACCESSORY : undefined;
  const whatsappHref = buildWhatsAppUrl(buildProductInquiryMessage(product, undefined, activeAccessory));

  const categoryLogo = categoryLogoMap[categoryId];

  useEffect(() => {
    setCurrentImage(0);
    setHairDryerSelected(false);
    const timer = window.setTimeout(() => {
      images.slice(1).forEach((src) => {
        if (src) { const img = new Image(); img.src = src; }
      });
    }, 300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const goPrev = () => setCurrentImage((i) => (i - 1 + images.length) % images.length);
  const goNext = () => setCurrentImage((i) => (i + 1) % images.length);

  return (
    <div className="mx-auto max-w-4xl animate-fade-in">
      {/* Header with category identity */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onBack}
          className="h-12 border border-primary/30 px-5 text-sm tracking-[0.2em] uppercase text-foreground shadow-glow w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a {categoryTitle}
        </Button>

        {/* Category brand logo */}
        {categoryLogo && (
          <div className="h-7 flex items-center justify-end">
            <img
              src={categoryLogo}
              alt={`MerPro — ${categoryTitle}`}
              className={`object-contain brightness-0 invert opacity-60 ${
                categoryId === "carros" ? "max-h-4 max-w-[140px]" : "h-full"
              }`}
            />
          </div>
        )}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Left: Image gallery */}
        <div className="relative aspect-square overflow-hidden rounded-sm border border-border bg-card">
          <img
            src={images[currentImage]}
            alt={`${product.name} ${currentImage + 1}`}
            className="h-full w-full object-contain transition-opacity duration-300"
            width={600}
            height={600}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Imagen anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Imagen siguiente"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentImage(idx)}
                    aria-label={`Ir a imagen ${idx + 1}`}
                    className={`h-2 w-2 rounded-full transition-colors ${idx === currentImage ? "bg-primary" : "bg-foreground/30"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right: Product info */}
        <div className="flex flex-col justify-center">
          {product.note ? (
            <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary">
              {product.note}
            </span>
          ) : null}

          <h3 className="mb-4 font-heading text-4xl text-foreground md:text-5xl">{product.name}</h3>
          <p className="mb-2 whitespace-pre-line leading-relaxed text-muted-foreground">{product.description}</p>

          {product.dimensions ? (
            <p className="mb-6 text-sm text-muted-foreground">
              📐 Medidas: <span className="text-foreground">{product.dimensions}</span>
            </p>
          ) : null}

          {/* Variants */}
          <div className="mb-4 overflow-hidden rounded-sm border border-border">
            <div className="bg-muted px-4 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {product.variants.length > 1
                ? "Variantes disponibles — Los precios y medidas pueden variar según el modelo"
                : "Precio disponible"}
            </div>
            {product.variants.map((variant) => (
              <div key={variant.code} className="border-t border-border px-4 py-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <span className="mr-2 text-xs text-muted-foreground">#{variant.code}</span>
                    <span className="text-sm text-foreground">{variant.name}</span>
                  </div>
                  <span className="font-heading text-lg text-primary sm:min-w-[120px] sm:text-right">
                    {variant.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {product.variants.length > 1 ? (
            <p className="mb-4 text-xs italic text-muted-foreground">
              * Los precios, medidas y especificaciones pueden variar según la variante seleccionada. Consultá por la opción que necesitás.
            </p>
          ) : null}

          {/* ── Accessory: Hair Dryer (carros category only) ── */}
          {showHairDryer && (
            <div className="mb-5">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Accesorio extra
              </p>
              <button
                type="button"
                onClick={() => setHairDryerSelected((v) => !v)}
                className={`w-full flex items-center justify-between rounded-sm border px-4 py-3 text-left transition-all duration-200 ${
                  hairDryerSelected
                    ? "border-primary bg-primary/10 shadow-glow"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Checkbox visual */}
                  <div
                    className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border transition-colors duration-200 ${
                      hairDryerSelected ? "border-primary bg-primary" : "border-border bg-background"
                    }`}
                  >
                    {hairDryerSelected && <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {HAIR_DRYER_ACCESSORY.name}
                    </p>
                    <p className="text-xs text-muted-foreground">Accesorio adicional</p>
                  </div>
                </div>
                <span className={`font-heading text-base transition-colors ${hairDryerSelected ? "text-primary" : "text-muted-foreground"}`}>
                  +{HAIR_DRYER_ACCESSORY.price}
                </span>
              </button>
            </div>
          )}

          {/* WhatsApp CTA */}
          <Button asChild className="h-12 w-full tracking-[0.2em] uppercase sm:w-auto">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Consultar por WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CatalogProductDetail;
