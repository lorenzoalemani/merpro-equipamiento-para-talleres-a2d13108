import marqueeText from "@/assets/marquee-text.svg";

const LogoMarquee = () => {
  const repeats = 8;
  const items = Array.from({ length: repeats }, (_, i) => (
    <img
      key={i}
      src={marqueeText}
      alt="MerPro - MerPro Studio - MerPro Racing"
      className="h-6 md:h-7 object-contain mx-8 opacity-90 flex-shrink-0"
    />
  ));

  return (
    <section className="py-2 bg-background border-b border-border overflow-hidden">
      <div className="relative w-full">
        <div className="flex animate-marquee items-center" style={{ width: "max-content" }}>
          {items}
          {items}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
