import { ChevronRight } from "lucide-react";

import type { CatalogCategory, Product } from "@/data/catalogData";
import { formatPrice, getProductLowestPrice } from "@/lib/catalog";

interface RecommendedProductsProps {
  category: CatalogCategory;
  currentProduct: Product;
  onSelectProduct: (product: Product) => void;
}

const RecommendedProducts = ({ category, currentProduct, onSelectProduct }: RecommendedProductsProps) => {
  const recommended = category.products.filter((p) => p.id !== currentProduct.id).slice(0, 4);

  if (recommended.length === 0) return null;

  return (
    <section className="border-t border-border bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">También te puede interesar</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground">PRODUCTOS RECOMENDADOS</h2>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommended.map((product, index) => {
            const lowestPrice = formatPrice(getProductLowestPrice(product));

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className="group rounded-sm border border-border bg-card overflow-hidden text-left transition-colors duration-300 hover:border-primary/30 animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="aspect-square overflow-hidden bg-background">
                  <img
                    src={product.images && product.images.length > 0 ? product.images[0] : product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={400}
                    height={400}
                  />
                </div>

                <div className="p-4">
                  {product.note ? (
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">{product.note}</span>
                  ) : null}

                  <h4 className="mb-1 font-heading text-xl text-foreground">{product.name}</h4>

                  {product.variants.length === 1 ? (
                    <p className="font-heading text-lg text-primary">{product.variants[0].price}</p>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Desde <span className="font-semibold text-primary">{lowestPrice}</span>
                    </p>
                  )}

                  <div className="mt-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Ver <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RecommendedProducts;
