import { useEffect, useRef } from "react";
import logoStudio from "@/assets/logos/merpro-studio.png";
import logoEquipamientos from "@/assets/logos/merpro-equipamientos.png";
import logoRacing from "@/assets/logos/merpro-racing.png";

const brands = [
  {
    logo: logoRacing,
    alt: "MerPro Racing",
    label: "RACING",
    description:
      "Desarrollamos separadores y accesorios de alto rendimiento para camionetas, pensados para potenciar estilo, seguridad y personalización.",
    tag: "Separadores & Enganches",
  },
  {
    logo: logoEquipamientos,
    alt: "MerPro Equipamientos",
    label: "EQUIPAMIENTOS",
    description:
      "Fabricamos soluciones robustas y confiables para talleres, orientadas a mejorar la productividad y facilitar el trabajo diario de profesionales.",
    tag: "Equipamiento de Taller",
  },
  {
    logo: logoStudio,
    alt: "MerPro Studio",
    label: "STUDIO",
    description:
      "Diseñamos carros y mobiliario funcional para organizar espacios de trabajo, combinando practicidad, durabilidad y un diseño moderno.",
    tag: "Carros & Mobiliario",
  },
];

const BrandsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = [sectionRef.current, ...cardsRef.current].filter(Boolean) as Element[];
    const observers = elements.map((el) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            obs.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="marcas"
      ref={sectionRef}
      className="scroll-mt-24 py-24 bg-card border-t border-border overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 reveal" ref={(el) => { /* handled by section observer */ }}>
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Conócenos</p>
          <h2 className="font-heading text-5xl md:text-6xl text-foreground">NUESTRAS MARCAS</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Tres líneas de productos, una sola misión: equipar tu espacio con calidad y diseño profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {brands.map((brand, index) => (
            <div
              key={brand.alt}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="reveal group relative flex flex-col bg-background border border-border rounded-sm overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-glow hover:-translate-y-1"
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              {/* Top number decoration */}
              <div className="absolute top-4 right-4 font-heading text-6xl text-border/40 select-none leading-none group-hover:text-primary/10 transition-colors duration-300">
                0{index + 1}
              </div>

              {/* Logo area */}
              <div className="relative px-8 pt-10 pb-6">
                <div className="h-10 flex items-center mb-4">
                  <img
                    src={brand.logo}
                    alt={brand.alt}
                    className="h-full object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {/* Animated accent line */}
                <div className="h-px w-8 bg-primary mb-6 transition-all duration-500 group-hover:w-16" />

                {/* Tag chip */}
                <span className="inline-block rounded-sm border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-primary mb-4">
                  {brand.tag}
                </span>
              </div>

              {/* Description */}
              <div className="px-8 pb-8 flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {brand.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
