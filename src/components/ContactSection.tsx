import { Mail, Phone } from "lucide-react";

const socialBrands = [
  {
    name: "merpro.ar",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/merpro.ar/", icon: "instagram" },
      { label: "Facebook", href: "https://www.facebook.com/people/MerPro-Equipamientos/61550575104459/", icon: "facebook" },
      { label: "TikTok", href: "https://www.tiktok.com/@merpro.ar", icon: "tiktok" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/merpro%C2%AE/", icon: "linkedin" },
    ],
  },
  {
    name: "merproracing",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/merproracing/", icon: "instagram" },
      { label: "Facebook", href: "https://www.facebook.com/merproracing/", icon: "facebook" },
    ],
  },
  {
    name: "merprostudio",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/merprostudio/", icon: "instagram" },
      { label: "Facebook", href: "https://www.facebook.com/merprostudio/", icon: "facebook" },
    ],
  },
];

const ContactSection = () => {
  return (
    <section id="contacto" className="scroll-mt-24 py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">Hablemos</p>
          <h2 className="font-heading text-5xl md:text-6xl text-foreground">CONTACTO</h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            ¡Tu consulta no molesta! Escribinos y te asesoramos sin compromiso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left: Contact info + socials */}
          <div className="space-y-8">
            <div className="bg-background border border-border rounded-sm p-8 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Mail size={18} className="text-primary" />
                  <h3 className="font-heading text-xl text-foreground">Correo electrónico</h3>
                </div>
                <a href="mailto:ventas@merpro.com.ar" className="text-muted-foreground hover:text-foreground transition-colors">
                  ventas@merpro.com.ar
                </a>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Phone size={18} className="text-primary" />
                  <h3 className="font-heading text-xl text-foreground">Teléfono</h3>
                </div>
                <a href="tel:+5493493522047" className="text-muted-foreground hover:text-foreground transition-colors">
                  +54 9 3493 522047
                </a>
              </div>
            </div>

            {/* Social brands */}
            <div className="space-y-4">
              {socialBrands.map((brand) => (
                <div key={brand.name} className="flex items-center justify-between bg-background border border-border rounded-sm px-6 py-4">
                  <span className="text-sm font-semibold text-foreground tracking-wider">{brand.name}</span>
                  <div className="flex items-center gap-3">
                    {brand.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                        aria-label={`${brand.name} ${link.label}`}
                      >
                        <SocialIcon name={link.icon} />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map */}
          <div className="space-y-4">
            <div className="bg-background border border-border rounded-sm p-8">
              <h3 className="font-heading text-2xl text-foreground mb-2">Ubicación</h3>
              <p className="text-muted-foreground mb-6">Tacural, Santa Fe</p>
              <div className="aspect-[4/3] w-full rounded-sm overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3425.595218785014!2d-61.597942524710916!3d-30.842006368719556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94354336897faa37%3A0x79f7f7dc661921c6!2sMerpro%20Equipamientos!5e0!3m2!1ses!2sar!4v1758026005458!5m2!1ses!2sar"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Merpro Equipamientos"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialIcon = ({ name }: { name: string }) => {
  switch (name) {
    case "instagram":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    default:
      return null;
  }
};

export default ContactSection;
