import reelsBg from "@/assets/reels-bg.png";

const reels = [
  { url: "https://www.instagram.com/p/DDnlIUHvxsv/", id: "DDnlIUHvxsv" },
  { url: "https://www.instagram.com/p/DGCKWsYN0vO/", id: "DGCKWsYN0vO" },
  { url: "https://www.instagram.com/p/DRSFVwFjhkp/", id: "DRSFVwFjhkp" },
  { url: "https://www.instagram.com/p/DMiFy1NM6u6/", id: "DMiFy1NM6u6" },
  { url: "https://www.instagram.com/p/C9TFfHERpS2/", id: "C9TFfHERpS2" },
  { url: "https://www.instagram.com/p/DTtJxD8EWFG/", id: "DTtJxD8EWFG" },
];

const InstagramReels = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={reelsBg}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <h2 className="text-3xl md:text-4xl font-heading tracking-wider text-foreground">
            SUMATE A LA <span className="text-primary">COMUNIDAD MERPRO</span>
          </h2>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/merpro.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-5 py-2 rounded-sm text-sm font-semibold tracking-wider flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              Instagram
            </a>
            <a
              href="https://www.instagram.com/merpro.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border text-foreground px-5 py-2 rounded-sm text-sm font-semibold tracking-wider hover:bg-secondary transition-colors"
            >
              Ver todos →
            </a>
          </div>
        </div>

        {/* Reels grid - 6 columns to fit all reels */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {reels.map((reel) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block"
            >
              {/* Container that masks the iframe to show ONLY the video */}
              <div
                className="relative w-full overflow-hidden rounded-xl bg-black shadow-2xl"
                style={{ aspectRatio: "9 / 16" }}
              >
                {/* The iframe is enlarged and shifted so only the video portion is visible.
                    Instagram embed structure: header (~54px) + media (square/portrait) + footer (~140px).
                    We scale the iframe larger than the container and clip with overflow-hidden. */}
                <div
                  className="absolute"
                  style={{
                    top: "-58px",
                    left: "-1px",
                    width: "calc(100% + 2px)",
                    height: "calc(100% + 200px)",
                  }}
                >
                  <iframe
                    src={`https://www.instagram.com/p/${reel.id}/embed/?hidecaption=true`}
                    className="w-full h-full border-0 pointer-events-none"
                    scrolling="no"
                    allowTransparency
                    title={`Instagram reel ${reel.id}`}
                  />
                </div>
                {/* Hover overlay & click capture */}
                <div className="absolute inset-0 bg-transparent group-hover:bg-black/20 transition-colors cursor-pointer" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramReels;
