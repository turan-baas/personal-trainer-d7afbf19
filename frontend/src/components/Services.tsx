"use client";

const services = [
  {
    title: "Birebir Kişisel Antrenman",
    description:
      "Tamamen size özel hazırlanan antrenman programı ile hedeflerinize en hızlı şekilde ulaşın. Uzman antrenörünüz her hareketi takip eder, form düzeltmeleri yapar ve motivasyonunuzu yüksek tutar.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Grup Antrenmanları",
    description:
      "Küçük gruplarla yapılan yüksek enerjili antrenmanlar. Birlikte çalışmanın motivasyonuyla daha eğlenceli ve etkili egzersizler yapın. Fonksiyonel antrenman, HIIT ve dayanıklılık programları mevcuttur.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: "Beslenme Koçluğu",
    description:
      "Antrenman kadar beslenme de önemlidir. Diyetisyen desteğiyle hazırlanan kişisel beslenme planları, vücut analizi ve düzenli takip ile beslenme alışkanlıklarınızı kökten değiştirin.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Hizmetlerimiz
          </p>
          <h2
            className="font-semibold text-[var(--color-text)]"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Size Özel Çözümler
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group bg-white rounded-2xl border border-neutral-200 p-8 lg:p-10 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]/30 transition-all duration-300 cursor-default`}
            >
              <div className="text-[var(--color-accent)] mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3
                className="text-lg font-semibold text-[var(--color-text)] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {service.title}
              </h3>
              <p className="text-[var(--color-text-muted)] text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-[var(--color-text-muted)] mb-6">
            Hangi programın size uygun olduğunu birlikte belirleyelim.
          </p>
          <a
            href="#iletisim"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
          >
            Ücretsiz Danışma Randevusu
          </a>
        </div>
      </div>
    </section>
  );
}
