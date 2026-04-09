"use client";

export default function About() {
  return (
    <section id="hakkimizda" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text */}
          <div className="lg:col-span-3 reveal">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2
              className="font-semibold mb-8 text-[var(--color-text)]"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Profesyonel Antrenman,{" "}
              <span className="text-[var(--color-accent)]">Kişiye Özel</span> Yaklaşım
            </h2>
            <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
              Akademifit, İstanbul Beşiktaş&apos;ın en prestijli lokasyonlarından biri olan
              Nisbetiye&apos;deki Ayyıldız İş Merkezi&apos;nde hizmet vermektedir. Stüdyomuz,
              her bireyin farklı bir hedefe sahip olduğu inancıyla kurulmuştur — kilo
              vermek, kas kazanmak ya da genel sağlığınızı iyileştirmek, hangi amaçla
              gelirseniz gelin, size özel bir program sizi bekliyor.
            </p>
            <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
              Deneyimli antrenör kadromuz, spor bilimleri alanında uzmanlık ve
              sertifikalara sahip profesyonellerden oluşmaktadır. Her antrenman seansı,
              bilimsel veriler ışığında ve tamamen sizin bedeninize uygun şekilde
              planlanır. Biz sadece egzersiz yaptırmıyoruz; bir yaşam tarzı
              değişikliği sunuyoruz.
            </p>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Nisbetiye&apos;nin dinamik ve enerjik atmosferinde, modern ekipmanlarla
              donatılmış stüdyomuzda kendinizi evinizde hissedeceksiniz. Akademifit
              ailesi olarak sizleri aramızda görmekten mutluluk duyarız.
            </p>
          </div>

          {/* Google Rating Card */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative flex items-center justify-center">
              <div className="w-72 mx-auto bg-white rounded-2xl shadow-lg border border-neutral-100 p-8 text-center">
                {/* Google icon */}
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-surface)] flex items-center justify-center">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </div>

                <p className="text-[var(--color-text-muted)] text-xs uppercase tracking-[0.15em] font-medium mb-3">
                  Google Değerlendirmesi
                </p>

                <span
                  className="block text-[var(--color-text)] leading-none mb-3"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "4rem",
                    fontWeight: 700,
                  }}
                >
                  5.0
                </span>

                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-[var(--color-accent)]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-[var(--color-text-muted)] text-sm">
                  Mükemmel müşteri memnuniyeti
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
