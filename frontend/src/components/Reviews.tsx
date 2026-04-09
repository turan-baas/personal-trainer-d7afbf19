"use client";

const reviews = [
  {
    text: "Akademifit'e başladığımdan beri hayatım değişti. Antrenörüm beni her seans motive ediyor ve programım tamamen bana özel. 3 ayda hedeflediğim kiloya ulaştım ve kendimi harika hissediyorum.",
    name: "Elif Yılmaz",
  },
  {
    text: "Daha önce birçok spor salonuna gittim ama hiçbirinde bu kadar profesyonel bir yaklaşımla karşılaşmadım. Ekipmanlar son model, stüdyo tertemiz ve antrenörler gerçekten işinin ehli.",
    name: "Burak Özdemir",
  },
  {
    text: "Beslenme koçluğu hizmeti inanılmaz faydalı. Hem antrenman hem beslenme planımı birlikte yürütüyoruz. Nisbetiye'deki konumu da benim için çok ideal, iş çıkışı kolayca uğrayabiliyorum.",
    name: "Selin Aktaş",
  },
];

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="yorumlar" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header with inline rating */}
        <div className="text-center mb-16 reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Müşteri Yorumları
          </p>
          <h2
            className="font-semibold text-[var(--color-text)] mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Müşterilerimiz Ne Diyor?
          </h2>
          <div className="inline-flex items-center gap-3 bg-[var(--color-surface)] rounded-full px-6 py-3">
            <span
              className="text-[var(--color-text)] font-bold text-2xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              5.0
            </span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 text-[var(--color-accent)]" />
              ))}
            </div>
            <span className="text-[var(--color-text-muted)] text-sm">
              Google üzerinde mükemmel puan
            </span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Quote mark */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-[var(--color-accent)] opacity-20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.15C7.546 6.067 5.983 8.788 5.983 11h4v10H0z" />
              </svg>

              <p className="text-[var(--color-text)] italic leading-relaxed mb-6 text-base">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface)] flex items-center justify-center text-sm font-semibold text-[var(--color-accent)]">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-sm text-[var(--color-text)]">
                    {review.name}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <StarIcon key={j} className="w-3 h-3 text-[var(--color-accent)]" />
                      ))}
                    </div>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      Google Review
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
