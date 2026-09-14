const TopBanner = () => {
  const text = "ENVÍOS A TODO EL PAÍS";
  // Repeat enough times for seamless loop
  const items = Array.from({ length: 20 }, (_, i) => (
    <span key={i} className="mx-8 text-xs font-semibold tracking-[0.2em] uppercase whitespace-nowrap text-foreground">
      {text}
    </span>
  ));

  return (
    <div className="bg-primary overflow-hidden py-2">
      <div className="flex animate-marquee-text" style={{ width: "max-content" }}>
        {items}
        {items}
      </div>
    </div>
  );
};

export default TopBanner;
