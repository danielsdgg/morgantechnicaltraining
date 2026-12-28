import Link from "next/link";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import NextIntake from "@/components/NextIntake";
import { Faqs, button, h2, wrap } from "@/components/PageParts";

const grotesk = Space_Grotesk({ subsets: ["latin"] });
const mono = JetBrains_Mono({ subsets: ["latin"] });
const panel = "rounded-xl border border-gold/30 bg-white/5 p-6 transition hover:border-gold hover:shadow-[0_0_30px_rgba(207,154,52,0.35)]";

export type Course = {
  name: string; path: string; theme: "data" | "cyber"; headline: string; intro: string; description: string;
  overview: string[]; tools: string[]; weeks: string[][]; skills: string[][]; audience: string[][]; careers: string[][]; faqs: string[][];
};

const requirements = ["A laptop", "Stable internet (10 Mbps or more)", "Basic computer literacy and file management", "Proficiency in written and spoken English", "A code editor such as VS Code and a browser such as Chrome", "Availability for weekday classes and weekend practice", "Willingness to collaborate and follow the code of conduct"];
const terminal = ["$ whoami", "future_defender", "$ learn --networks --linux", "[ok] foundations loaded", "$ scan --lab --authorised", "[ok] report ready"];

function Visual({ theme }: { theme: Course["theme"] }) {
  return (
    <div aria-hidden className={`${mono.className} rise rounded-xl border border-gold/40 bg-neutral-950 p-6 shadow-[0_0_60px_rgba(207,154,52,0.3)]`}>
      <p className="mb-5 text-xs text-white/60">{theme === "data" ? "insights.ipynb" : "secure_terminal"}</p>
      {theme === "data" ? (
        <div className="flex h-56 items-end gap-3">
          {[35, 55, 42, 70, 62, 88, 100].map((h, i) => (
            <div key={i} className="rise flex-1 rounded-t bg-gradient-to-t from-gold/30 to-gold" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      ) : (
        <div className="min-h-56 text-sm leading-8">
          {terminal.map((l, i) => <p key={l} className={`rise ${l.startsWith("$") ? "text-white" : "text-gold"}`} style={{ animationDelay: `${i * 0.4}s` }}>{l}</p>)}
          <span className="cursor text-gold">▮</span>
        </div>
      )}
    </div>
  );
}

function Grid({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className={wrap}>
      <h2 className={h2}>{title}</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([t, d]) => <div key={t} className={`${panel} reveal`}><h3 className="text-xl font-bold text-gold">{t}</h3><p className="mt-3 text-white/80">{d}</p></div>)}
      </div>
    </section>
  );
}

export default function TechCourse(c: Course) {
  const site = "https://morgantechnicaltraining.co.ke";
  const schema = {
    "@context": "https://schema.org", "@type": "Course", name: `Introduction to ${c.name}`, description: c.description, url: site + c.path,
    teaches: c.tools,
    provider: { "@type": "EducationalOrganization", name: "Morgan Technical Training", url: site },
    offers: { "@type": "Offer", price: 36000, priceCurrency: "KES", category: "Paid" },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "P2M" },
  };
  const faqs = [
    ["Do I need experience or a degree?", "No. The course starts from zero. You need basic computer literacy and good English."],
    ["How long is the course and when are classes?", "2 months. Live classes run Monday to Friday, 9:00 to 10:30 am EAT, with practice on weekends."],
    ["How much does it cost?", "KES 36,000, in two installments of KES 18,000."],
    ["Can I study from outside Kikuyu?", "Yes. The course is fully online."],
    ["Do I get a certificate?", "Yes, when you successfully complete the course."],
    ...c.faqs,
  ];

  return (
    <main className={`${grotesk.className} bg-black text-white`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="grid-bg border-b border-gold/30">
        <div className={`${wrap} grid items-center gap-12 md:py-28 lg:grid-cols-2`}>
          <div className="rise">
            <h1 className="text-4xl font-bold md:text-6xl">{c.headline}</h1>
            <p className="mt-6 text-lg text-white/80">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/apply/" className={button}>Apply now</Link>
              <a href="#curriculum" className="rounded-full border border-gold px-6 py-3 font-bold hover:bg-white hover:text-black">See the curriculum</a>
            </div>
            <p className={`${mono.className} mt-8 text-sm text-gold`}>&gt; next_intake: <NextIntake /></p>
          </div>
          <Visual theme={c.theme} />
        </div>
      </section>

      <section className={`${wrap} grid gap-8 md:grid-cols-2`}>
        <h2 className={h2}>About this {c.name.toLowerCase()} course</h2>
        <div className="space-y-4 text-lg text-white/80">{c.overview.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <ul aria-label="Tools and topics" className={`${mono.className} flex flex-wrap justify-center gap-3 bg-gold px-4 py-6 text-black`}>
        {c.tools.map((t) => <li key={t} className="rounded-full border-2 border-black px-4 py-1 font-bold">{t}</li>)}
      </ul>

      <Grid title="Skills you will build" items={c.skills} />

      <section id="curriculum" className="grid-bg scroll-mt-28 border-y border-gold/30">
        <div className={wrap}>
          <h2 className={h2}>8-week {c.name.toLowerCase()} curriculum</h2>
          <ol className="mt-10 space-y-5">
            {c.weeks.map(([w, t, d]) => (
              <li key={w} className="reveal grid gap-4 rounded-xl border border-gold/30 bg-black p-6 hover:border-gold md:grid-cols-[12rem_1fr]">
                <p className={`${mono.className} text-gold`}>{w}</p>
                <div><h3 className="text-2xl font-bold">{t}</h3><p className="mt-2 text-white/80">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Grid title="Who this course is for" items={c.audience} />
      <Grid title="Where these skills can lead" items={c.careers} />
      <p className="mx-auto max-w-6xl px-4 text-white/60">This is an introductory course. Specialist roles usually need further study and practice.</p>

      <section className={`${wrap} grid gap-8 md:grid-cols-2`}>
        <div className={panel}>
          <h2 className={h2}>Requirements</h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-gold">{requirements.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <div className="rounded-xl bg-gold p-8 text-black">
          <h2 className={h2}>Fees and how to join</h2>
          <p className="mt-5 text-5xl font-bold">KES 36,000</p>
          <p className="mt-3">Two installments: KES 18,000 before classes begin and KES 18,000 after 4 weeks.</p>
          <ol className="mt-4 list-decimal space-y-1 pl-5"><li>Send your application.</li><li>We contact you to confirm your place.</li><li>Pay the first installment and join class.</li></ol>
          <Link href="/apply/" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">Apply now</Link>
        </div>
      </section>

      <Faqs items={faqs} />
      <p className={wrap}>Also explore our <Link href="/software-engineering-course/" className="font-bold text-gold underline">software engineering course</Link>.</p>
    </main>
  );
}
