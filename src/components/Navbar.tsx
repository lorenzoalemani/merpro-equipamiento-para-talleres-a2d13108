import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoMain from "@/assets/logos/merpro-main.png";
import { catalogs } from "@/data/catalogData";

interface NavbarProps {
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onNavigateContact: () => void;
  onNavigateBrands: () => void;
  onSelectCategory: (categoryId: string) => void;
}

const Navbar = ({
  onNavigateHome,
  onNavigateCatalog,
  onNavigateContact,
  onNavigateBrands,
  onSelectCategory,
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCatalogDropdown, setShowCatalogDropdown] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowLogo(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setShowCatalogDropdown(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setShowCatalogDropdown(false), 150);
  };

  const handleNavigate = (action: () => void) => {
    action();
    setIsOpen(false);
    setShowCatalogDropdown(false);
  };

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        <button
          type="button"
          onClick={() => handleNavigate(onNavigateHome)}
          className="flex items-center"
        >
          <img
            src={logoMain}
            alt="MerPro"
            className={`h-6 object-contain brightness-0 invert transition-opacity duration-300 ${showLogo ? "opacity-100" : "opacity-0"}`}
          />
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <button type="button" onClick={() => handleNavigate(onNavigateHome)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">
            Inicio
          </button>

          <div className="relative" onMouseEnter={handleDropdownEnter} onMouseLeave={handleDropdownLeave}>
            <button type="button" onClick={() => handleNavigate(onNavigateCatalog)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">
              Catálogo
            </button>
            {showCatalogDropdown && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-sm shadow-lg py-2 animate-fade-in">
                {catalogs.map((cat) => (
                  <button key={cat.id} type="button" onClick={() => { onSelectCategory(cat.id); setShowCatalogDropdown(false); }} className="block w-full text-left px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                    {cat.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button type="button" onClick={() => handleNavigate(onNavigateContact)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">
            Contacto
          </button>

          <button type="button" onClick={() => handleNavigate(onNavigateBrands)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">
            Nuestras Marcas
          </button>
        </div>

        <button type="button" onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground" aria-label="Abrir menú">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-6 pt-2 space-y-4">
          <button type="button" onClick={() => handleNavigate(onNavigateHome)} className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">Inicio</button>
          <button type="button" onClick={() => handleNavigate(onNavigateCatalog)} className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">Catálogo</button>
          <div className="pl-4 space-y-2">
            {catalogs.map((cat) => (
              <button key={cat.id} type="button" onClick={() => { onSelectCategory(cat.id); setIsOpen(false); }} className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                {cat.title}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => handleNavigate(onNavigateContact)} className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">Contacto</button>
          <button type="button" onClick={() => handleNavigate(onNavigateBrands)} className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase">Nuestras Marcas</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
