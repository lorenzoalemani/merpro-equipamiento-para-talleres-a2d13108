import { useEffect, useState } from "react";

import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogoMarquee from "@/components/LogoMarquee";
import CatalogSection from "@/components/CatalogSection";
import DividerImage from "@/components/DividerImage";
import InstagramReels from "@/components/InstagramReels";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import BrandsSection from "@/components/BrandsSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import RecommendedProducts from "@/components/catalog/RecommendedProducts";
import { catalogs, type Product } from "@/data/catalogData";
import { queueScrollToSection } from "@/lib/catalog";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // When a product is opened, scroll to top so the detail is the first thing visible
  useEffect(() => {
    if (activeProduct) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [activeProduct]);

  const handleNavigateHome = () => {
    setActiveCategory(null);
    setActiveProduct(null);
    queueScrollToSection("inicio");
  };

  const handleNavigateCatalog = () => {
    setActiveCategory(null);
    setActiveProduct(null);
    queueScrollToSection("catalogo");
  };

  const handleNavigateContact = () => {
    queueScrollToSection("contacto");
  };

  const handleNavigateBrands = () => {
    queueScrollToSection("marcas");
  };

  const handleSelectCategory = (categoryId: string) => {
    setActiveProduct(null);
    setActiveCategory(categoryId);
    queueScrollToSection("catalogo");
  };

  const handleSelectProduct = (product: Product) => {
    setActiveProduct(product);
  };

  const activeCategoryObj = catalogs.find((c) => c.id === activeCategory);

  // PRODUCT-FOCUSED MODE: show only detail + recommended + contact + brands
  if (activeProduct && activeCategoryObj) {
    return (
      <div className="min-h-screen bg-background">
        <TopBanner />
        <Navbar
          onNavigateHome={handleNavigateHome}
          onNavigateCatalog={handleNavigateCatalog}
          onNavigateContact={handleNavigateContact}
          onNavigateBrands={handleNavigateBrands}
          onSelectCategory={handleSelectCategory}
        />
        <CatalogSection
          activeCategory={activeCategory}
          activeProduct={activeProduct}
          onSelectCategory={setActiveCategory}
          onSelectProduct={setActiveProduct}
        />
        <RecommendedProducts
          category={activeCategoryObj}
          currentProduct={activeProduct}
          onSelectProduct={handleSelectProduct}
        />
        <ContactSection />
        <BrandsSection />
        <Footer />
        <WhatsAppButton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBanner />
      <Navbar
        onNavigateHome={handleNavigateHome}
        onNavigateCatalog={handleNavigateCatalog}
        onNavigateContact={handleNavigateContact}
        onNavigateBrands={handleNavigateBrands}
        onSelectCategory={handleSelectCategory}
      />
      <HeroSection />
      <LogoMarquee />
      <CatalogSection
        activeCategory={activeCategory}
        activeProduct={activeProduct}
        onSelectCategory={setActiveCategory}
        onSelectProduct={setActiveProduct}
      />
      <BrandsSection />
      <DividerImage />
      <InstagramReels />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
