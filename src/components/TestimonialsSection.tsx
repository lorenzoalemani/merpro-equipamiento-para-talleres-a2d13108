import { useState, useEffect, useRef, useCallback } from "react";
import { Star } from "lucide-react";

// ─── Testimonials data — easy to update ───────────────────────────────────────
interface Testimonial {
  name: string;
  initials: string;
  comment: string;
  product: string;
  stars: 1 | 2 | 3 | 4 | 5;
}

const testimonials: Testimonial[] = [
  {
    name: "Rodrigo M.",
    initials: "RM",
    comment:
      "Compré el carro de 5 cajones para el taller y la calidad es increíble. La pintura al horno quedó perfecta y las correderas telescópicas son muy suaves. Vale cada peso.",
    product: "Carro 5 Cajones Grande",
    stars: 5,
  },
  {
    name: "Sebastián P.",
    initials: "SP",
    comment:
      "Los separadores para la Hilux llegaron bien empaquetados y el ajuste fue exacto. Se nota que son fabricados con corte láser. Muy buena atención también.",
    product: "Separadores Toyota Hilux",
    stars: 5,
  },
  {
    name: "Laura G.",
    initials: "LG",
    comment:
      "El armario de 5 puertas galvanizado es una bestia. Lo pusimos en el taller y transformó completamente el espacio. El envío fue rápido y llegó sin daños.",
    product: "Armario 5 Puertas Galvanizado",
    stars: 5,
  },
  {
    name: "Facundo T.",
    initials: "FT",
    comment:
      "Contraté el elevador de motos y es exactamente lo que necesitaba. Soporta el peso sin problemas. El diseño es muy sólido. Recomiendo MerPro al 100%.",
    product: "Elevador de Motos",
    stars: 5,
  },
  {
    name: "Matías R.",
    initials: "MR",
    comment:
      "Compré el carro 2 estaciones con tapa de madera para el detailing. Quedó espectacular en el taller. Los clientes siempre lo destacan. Excelente producto.",
    product: "Carro 2 Estaciones Tapa Madera",
    stars: 5,
  },
  {
    name: "Diego A.",
    initials: "DA",
    comment:
      "La mesa de competición plegable es práctica y robusta. La usamos en carreras y eventos. El logo grabado con láser le da un toque muy profesional.",
    product: "Mesa Competición Plegable",
    stars: 5,
  },
];

// ─── Star rating component ────────────────────────────────────────────────────
const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < count ? "fill-primary text-primary" : "fill-transparent text-border"}`}
      />
    ))}
  </div>
);

// ─── Testimonial Card ─────────────────────────────────────────────────────────
const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="flex flex-col gap-4 rounded-sm border border-border bg-card p-6 h-full transition-all duration-300 hover:border-primary/30 hover:shadow-glow">
    {/* Stars */}
    <StarRating count={testimonial.stars} />

    {/* Comment */}
    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
      "{testimonial.comment}"
    </p>

    {/* Footer */}
    <div className="flex items-center gap-3 pt-2 border-t border-border">
      {/* Avatar */}
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold tracking-wide">
        {testimonial.initials}
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
        <p className="text-xs text-primary truncate">{testimonial.product}</p>
      </div>
    </div>
  </div>
);

// ─── Main Section ─────────────────────────────────────────────────────────────
const AUTO_ADVANCE_MS = 5000;

const TestimonialsSection = () => {
  // How many cards visible depends on viewport — we track the "page" index
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  // Responsive: determine how many cards to show
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalSlides = Math.ceil(testimonials.length / visibleCount);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = () => {
    setActiveIndex((i) => (i - 1 + totalSlides) % totalSlides);
  };

  // Auto-advance
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  // Scroll reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Slice testimonials for current page
  const start = activeIndex * visibleCount;
  const visibleTestimonials = testimonials.slice(start, start + visibleCount);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-background border-t border-border overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-16 bg-border" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="h-px flex-1 max-w-16 bg-border" />
          </div>
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Lo que dicen nuestros clientes</p>
          <h2 className="font-heading text-5xl md:text-6xl text-foreground">
            EXPERIENCIAS DE CLIENTES
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Cards grid */}
          <div
            className={`grid gap-5 transition-all duration-500 ${
              visibleCount === 1 ? "grid-cols-1 max-w-md mx-auto" :
              visibleCount === 2 ? "grid-cols-2 max-w-2xl mx-auto" :
              "grid-cols-3"
            } ${revealed ? "opacity-100" : "opacity-0"}`}
            style={{ transition: "opacity 0.6s ease-out 0.2s" }}
          >
            {visibleTestimonials.map((t, i) => (
              <div
                key={`${activeIndex}-${i}`}
                className="animate-scale-in"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>

          {/* Navigation dots */}
          <div className="flex items-center justify-center gap-3 mt-10">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Anterior"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Ir a página ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeIndex
                      ? "w-6 h-2 bg-primary"
                      : "w-2 h-2 bg-border hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
