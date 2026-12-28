import Link from "next/link";

export type Campus = {
  slug: string; h1: string; description: string; about: string; fee: number; duration: string; iso: string;
  topics: string[][]; faqs: string[][];
};

const wrap = "mx-auto max-w-6xl px-4 py-16";
const h2 = "text-3xl font-black";
const button = "inline-block rounded-full bg-gold px-6 py-3 font-black text-black transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transform-none";

export default function CampusCourse(c: Campus) {
  const fee = `KES ${c.fee.toLocaleString("en-KE")}`;
  const faqs = [
    ["How much is the course?", `${fee}.`],
    ["How long does it take?", `${c.duration}.`],
    ["Where are the classes?", "In person at May House, 1st Floor, Suite 1C, Kikuyu Town, Kiambu County."],
    ...c.faqs,
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.h1,
    description: c.description,
    url: `https://morgantechnicaltraining.co.ke/courses/${c.slug}/`,
    teaches: c.topics.map(([t]) => t),
    provider: {
      "@type": "EducationalOrganization", name: "Morgan Technical Training", telephone: "+254726152560",
      address: { "@type": "PostalAddress", streetAddress: "May House, 1st Floor, Suite 1C", addressLocality: "Kikuyu", addressRegion: "Kiambu", addressCountry: "KE" },
    },
    offers: { "@type": "Offer", price: c.fee, priceCurrency: "KES", category: "Paid" },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", courseWorkload: c.iso },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-black text-white">
        <div className={`${wrap} md:py-24`}>
          <h1 className="max-w-3xl text-4xl font-black md:text-6xl">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg">{c.about}</p>
          <p className="mt-4 text-xl font-bold text-gold">{fee} for {c.duration.toLowerCase()}</p>
          <Link href="/apply/" className={`${button} mt-6`}>Apply now</Link>
        </div>
      </section>
      <section className={wrap}>
        <h2 className={h2}>What you will learn</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {c.topics.map(([t, d]) => (
            <div key={t} className="border-t-4 border-gold pt-4">
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="mt-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-t border-gold/40">
        <div className={wrap}>
          <h2 className={h2}>Fees, duration and questions</h2>
          <div className="mt-8 max-w-3xl divide-y divide-gold/40">
            {faqs.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-2">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8">Ask about class times on <a href="https://wa.me/254726152560" className="font-bold underline decoration-gold decoration-2">WhatsApp</a>, or see our <Link href="/courses/applied-computing/" className="font-bold underline decoration-gold decoration-2">computer packages course</Link>.</p>
        </div>
      </section>
    </main>
  );
}
