"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--color-primary)]">
        {/* Gradient mesh */}
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(232,168,56,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(232,168,56,0.1) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(45,45,45,0.8) 0%, transparent 70%)",
            backgroundSize: "200% 200%",
          }}
        />

        {/* Geometric shapes */}
        <div className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full border border-[var(--color-accent)]/20 animate-float" />
        <div className="absolute bottom-[20%] right-[8%] w-96 h-96 rounded-full border border-white/5 animate-float-reverse" />
        <div className="absolute top-[40%] right-[25%] w-48 h-48 rotate-45 border border-[var(--color-accent)]/10 animate-pulse-glow" />
        <div className="absolute bottom-[30%] left-[20%] w-32 h-32 rounded-full bg-[var(--color-accent)]/5 animate-float" />

        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-transparent via-[var(--color-accent)]/20 to-transparent origin-top-right -rotate-[25deg]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Small label */}
        <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-6">
          Personal Training Studio
        </p>

        {/* Main heading */}
        <h1
          className="text-white font-bold leading-[1.05] mb-8"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          Akademi<span className="text-[var(--color-accent)]">fit</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-white/90 text-lg lg:text-xl font-normal max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Beşiktaş&apos;ın kalbinde, size özel tasarlanmış antrenman programlarıyla
          hedefinize ulaşmanızı sağlıyoruz.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#iletisim"
            className="bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
          >
            Ücretsiz Danışma
          </a>
          <a
            href="https://wa.me/905552151454"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/30 text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:border-white/60 hover:bg-white/5 hover:scale-[1.03] transition-all duration-300"
          >
            WhatsApp İle Ulaşın
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[0.7rem] uppercase tracking-[0.2em]">Keşfet</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
