import CatalogCategoryGrid from "@/components/catalog/CatalogCategoryGrid";
import CatalogProductDetail from "@/components/catalog/CatalogProductDetail";
import CatalogProductGrid from "@/components/catalog/CatalogProductGrid";
import { catalogs, type Product } from "@/data/catalogData";
import { queueScrollToSection } from "@/lib/catalog";

interface CatalogSectionProps {
  activeCategory: string | null;
  activeProduct: Product | null;
  onSelectCategory: (categoryId: string | null) => void;
  onSelectProduct: (product: Product | null) => void;
}

const CatalogSection = ({
  activeCategory,
  activeProduct,
  onSelectCategory,
  onSelectProduct,
}: CatalogSectionProps) => {

  const active = catalogs.find((c) => c.id === activeCategory);

  const handleBack = () => {
    if (activeProduct) {
      onSelectProduct(null);
    } else {
      onSelectCategory(null);
    }
    queueScrollToSection("catalogo");
  };

  const handleSelectCategory = (categoryId: string) => {
    onSelectProduct(null);
    onSelectCategory(categoryId);
    queueScrollToSection("catalogo");
  };

  const handleSelectProduct = (product: Product) => {
    onSelectProduct(product);
    queueScrollToSection("catalogo");
  };

  return (
    <section id="catalogo" className="scroll-mt-24 py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header — only show when on category grid */}
        {!activeCategory && (
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Nuestros productos</p>
            <h2 className="font-heading text-5xl md:text-6xl text-foreground">PRODUCTOS</h2>
          </div>
        )}

        {!activeCategory && (
          <CatalogCategoryGrid catalogs={catalogs} onSelectCategory={handleSelectCategory} />
        )}

        {active && !activeProduct && (
          <CatalogProductGrid category={active} onBack={handleBack} onOpenProduct={handleSelectProduct} />
        )}

        {active && activeProduct && (
          <CatalogProductDetail
            categoryId={active.id}
            categoryTitle={active.title}
            product={activeProduct}
            onBack={handleBack}
          />
        )}
      </div>
    </section>
  );
};

export default CatalogSection;
