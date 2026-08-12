export default function PageHero({ eyebrow, title, sub, children }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="display mt-4 text-4xl leading-[1.05] sm:text-5xl">{title}</h1>
          {sub && <p className="mt-4 max-w-2xl text-base leading-relaxed text-inkSoft">{sub}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
