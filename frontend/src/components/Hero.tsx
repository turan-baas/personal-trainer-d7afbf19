"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Akademifit spor salonu"
          fill
          className="object-cover"
          priority
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        {/* Accent gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(232,168,56,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(232,168,56,0.08) 0%, transparent 50%)",
          }}
        />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-primary)] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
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
              className="text-white/90 text-lg lg:text-xl font-normal max-w-xl mx-auto lg:mx-0 mb-12 leading-relaxed"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Beşiktaş&apos;ın kalbinde, size özel tasarlanmış antrenman
              programlarıyla hedefinize ulaşmanızı sağlıyoruz.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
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

          {/* Right: Image Collage */}
          <div className="flex-shrink-0 hidden lg:block">
            <div className="relative w-[420px] h-[500px]">
              {/* Main image */}
              <div className="absolute top-0 right-0 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  src="/images/training-1.jpg"
                  alt="Kişisel antrenman"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Secondary image */}
              <div className="absolute bottom-0 left-0 w-[240px] h-[300px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  src="/images/training-2.jpg"
                  alt="Fitness egzersizi"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Accent decoration */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border-2 border-[var(--color-accent)]/30" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-[var(--color-accent)]/20" />
            </div>
          </div>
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
