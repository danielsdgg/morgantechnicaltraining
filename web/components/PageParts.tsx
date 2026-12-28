export const wrap = "mx-auto max-w-6xl px-4 py-16";
export const h2 = "text-3xl font-black md:text-4xl";
export const button = "inline-block rounded-full bg-gold px-6 py-3 font-black text-black transition hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(207,154,52,0.7)] motion-reduce:transform-none";
export const card = "reveal rounded-2xl border border-gold/50 bg-white p-6 text-black transition-colors hover:bg-gold";

export function Hero({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div aria-hidden className="drift absolute -right-20 -top-20 size-96 rounded-full bg-gold/30 blur-3xl" />
      <div className={`${wrap} rise relative md:py-28`}>
        <h1 className="max-w-3xl text-4xl font-black md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg">{text}</p>
        <div className="mt-8 flex flex-wrap gap-4">{children}</div>
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: React.ReactNode[][] }) {
  return (
    <section className={wrap}>
      <h2 className={h2}>Frequently asked questions</h2>
      <div className="mt-8 max-w-3xl divide-y divide-gold/40">
        {items.map(([q, a]) => (
          <details key={String(q)} className="reveal py-4">
            <summary className="cursor-pointer font-bold hover:underline">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
