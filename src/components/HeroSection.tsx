import heroBg from "@/assets/hero-bg-new.png";
import logoMain from "@/assets/logos/merpro-main.png";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - 3 images side by side with subtle separators */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="MerPro taller profesional"
          className="w-full h-full object-cover"
          width={1920}
          height={900}
          loading="eager"
          // @ts-expect-error fetchpriority is a valid HTML attribute
          fetchpriority="high"
          decoding="async"
        />

        {/* Darken overlay (kept) */}
        <div className="absolute inset-0 bg-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-fade-in">
          &nbsp;
        </p>
        <div className="mb-6 animate-fade-in flex justify-center" style={{ animationDelay: "0.1s" }}>
          <img src={logoMain} alt="MerPro" className="h-20 md:h-28 lg:h-36 object-contain brightness-0 invert" />
        </div>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Equipamiento para talleres, estudios & camionetas. Envíos a toda la Argentina.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <a
            href="#catalogo"
            className="bg-gradient-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            Ver productos
          </a>
          <a
            href="#contacto"
            className="border border-border text-foreground px-8 py-3 rounded-sm text-sm font-semibold tracking-widest uppercase hover:bg-secondary transition-colors"
          >
            Contacto
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#catalogo" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
        <ChevronDown size={28} />
      </a>
    </section>
  );
};

export default HeroSection;
