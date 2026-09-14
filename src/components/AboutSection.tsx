import { useEffect, useRef } from "react";
import dividerStudio from "@/assets/divider-studio.png";

const values = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: "Fabricación propia",
    description: "Producimos con corte láser de precisión y pintura en polvo al horno. Cada pieza sale de nuestro taller con estándares rigurosos.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: "Calidad certificada",
    description: "Usamos materiales de primera calidad: chapa de acero, correderas telescópicas y acabados duraderos que resisten el uso intensivo.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    title: "Atención personalizada",
    description: "Te asesoramos directamente para que elijas el producto que mejor se adapta a tu taller, camioneta o espacio de trabajo.",
  },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = [
      { el: leftRef.current, cls: "reveal-left" },
      { el: rightRef.current, cls: "reveal-right" },
    ];
    elements.forEach(({ el }) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) { el.classList.add("is-visible"); obs.disconnect(); }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
    });

    valuesRef.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add("is-visible"), i * 120);
            obs.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-card border-t border-border overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Main two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left: Text content */}
          <div
            ref={leftRef}
            className="reveal-left"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">La empresa</p>
            <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-6">
              QUIÉNES<br />SOMOS
            </h2>
            <div className="h-px w-12 bg-gradient-primary mb-8" />

            <p className="text-muted-foreground leading-relaxed mb-6">
              <span className="text-foreground font-medium">MerPro</span> nació con un objetivo claro: llevar equipamiento de calidad profesional a talleres, estudios y camionetas de toda la Argentina. Fabricamos cada producto con atención al detalle, usando tecnología de corte láser y materiales de primera selección.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nuestras tres líneas —<span className="text-foreground">Equipamientos</span>, <span className="text-foreground">Studio</span> y <span className="text-foreground">Racing</span>— cubren todo lo que necesitás para organizar tu espacio, mejorar tu flujo de trabajo y personalizar tu vehículo con productos que duran.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-sm border border-border bg-background px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Fabricación nacional
              </span>
              <span className="rounded-sm border border-border bg-background px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Envíos a todo el país
              </span>
              <span className="rounded-sm border border-border bg-background px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Corte láser de precisión
              </span>
            </div>
          </div>

          {/* Right: Image */}
          <div
            ref={rightRef}
            className="reveal-right relative"
          >
            <div className="relative overflow-hidden rounded-sm aspect-[4/3]">
              <img
                src={dividerStudio}
                alt="MerPro taller y fabricación"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-5 -left-5 hidden lg:block bg-background border border-border rounded-sm p-4 shadow-glow">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Envíos a</p>
              <p className="font-heading text-2xl text-primary">TODO EL PAÍS</p>
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {values.map((value, index) => (
            <div
              key={value.title}
              ref={(el) => { valuesRef.current[index] = el; }}
              className="reveal flex flex-col gap-4 rounded-sm border border-border bg-background p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-glow"
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10 text-primary">
                {value.icon}
              </div>
              <div>
                <h4 className="font-heading text-xl text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
