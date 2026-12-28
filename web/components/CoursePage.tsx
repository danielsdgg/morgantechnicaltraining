import Link from "next/link";
import NextIntake from "@/components/NextIntake";

type Props = { name: string; path: string; intro: string; description: string; weeks: string[][] };

const requirements = ["A laptop", "Stable internet (10 Mbps or more)", "Basic computer literacy and file management", "Proficiency in written and spoken English", "A code editor such as VS Code and a browser such as Chrome", "Availability for weekday classes and weekend practice", "Willingness to collaborate and follow the code of conduct"];
const wrap = "mx-auto max-w-6xl px-4 py-16";
const h2 = "text-3xl font-black";
const button = "mt-6 inline-block rounded-full bg-gold px-6 py-3 font-black text-black transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transform-none";

export default function CoursePage({ name, path, intro, description, weeks }: Props) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `Introduction to ${name}`,
    description,
    url: `https://morgantechnicaltraining.co.ke${path}`,
    provider: { "@type": "EducationalOrganization", name: "Morgan Technical Training", url: "https://morgantechnicaltraining.co.ke" },
    offers: { "@type": "Offer", price: 36000, priceCurrency: "KES", category: "Paid" },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "P2M" },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-black text-white">
        <div className={`${wrap} md:py-24`}>
          <h1 className="max-w-3xl text-4xl font-black md:text-6xl">Introduction to {name}</h1>
          <p className="mt-6 max-w-2xl text-lg">{intro}</p>
          <p className="mt-6 text-gold">Next intake: <NextIntake /></p>
          <Link href="/apply/" className={button}>Apply now</Link>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={h2}>What you will learn in 8 weeks</h2>
        <ol className="mt-8 divide-y divide-gold/40">
          {weeks.map(([w, t, d]) => (
            <li key={w} className="grid gap-2 py-5 md:grid-cols-[1fr_2fr_4fr]">
              <span className="font-bold">{w}</span>
              <h3 className="text-xl font-bold">{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-black text-white">
        <div className={`${wrap} grid gap-12 md:grid-cols-2`}>
          <div>
            <h2 className={h2}>Course requirements</h2>
            <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-gold">
              {requirements.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>
          <div>
            <h2 className={h2}>Schedule and fees</h2>
            <p className="mt-6">Live online classes Monday to Friday, 9:00 to 10:30 am EAT, with practical work on weekends.</p>
            <p className="mt-6 text-5xl font-black text-gold">KES 36,000</p>
            <p className="mt-4">Two installments of KES 18,000: before classes begin and after 4 weeks. You receive a certificate on successful completion. No degree is needed.</p>
            <Link href="/apply/" className={button}>Apply now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
