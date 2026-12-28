import type { Metadata } from "next";
import Link from "next/link";
import NextIntake from "@/components/NextIntake";
import { campus, online } from "./courses";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const site = "https://morgantechnicaltraining.co.ke";

const faqs = [
  ["Do I need a degree or coding experience?", "No. The online courses start from zero. You need basic computer literacy and good written and spoken English."],
  ["How much are the online courses?", "Software Engineering, Data Science and Cyber Security each cost KES 36,000, payable in two monthly installments of KES 18,000."],
  ["When are the live classes?", "Monday to Friday, 9:00 to 10:30 am East Africa Time, with exercises or project work on weekends."],
  ["When is the next online intake?", <>Our next intake is <NextIntake />. New intakes open on the first Friday of the month, or the following Friday if it is a public holiday. There is no December intake.</>],
  ["Will I get a certificate?", "Yes, when you successfully complete an online course or Applied Computing."],
  ["Where are the in-person classes?", "At May House, 1st Floor, Suite 1C, Kikuyu Town."],
];

const requirements = [
  "A laptop",
  "Stable internet (10 Mbps or more)",
  "Basic computer literacy and file management",
  "Proficiency in written and spoken English",
  "A code editor such as VS Code and a browser such as Chrome",
  "Availability for weekday live classes and weekend practice",
  "Willingness to collaborate and follow the code of conduct",
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${site}/#school`,
      name: "Morgan Technical Training",
      url: site,
      logo: `${site}/logo-mark.png`,
      telephone: ["+254726152560", "+254702106527"],
      address: { "@type": "PostalAddress", streetAddress: "May House, 1st Floor, Suite 1C", addressLocality: "Kikuyu", addressCountry: "KE" },
      sameAs: ["https://www.facebook.com/morgantechnicaltraining/", "https://www.instagram.com/morgan_technical_training/", "https://www.linkedin.com/company/morgan-technical-training/", "https://x.com/TechnicalM16539"],
    },
    ...online.map((c) => ({
      "@type": "Course",
      name: `Introduction to ${c.name}`,
      description: c.text,
      url: site + c.href,
      provider: { "@id": `${site}/#school` },
      offers: { "@type": "Offer", price: 36000, priceCurrency: "KES", category: "Paid" },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "P2M" },
    })),
  ],
};

const wrap = "mx-auto max-w-6xl px-4 py-16";
const h2 = "text-3xl font-black";
const gold = "inline-block rounded-sm bg-gold px-6 py-3 font-bold text-black";

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-black text-white">
        <div className={`${wrap} md:py-28`}>
          <h1 className="max-w-3xl text-4xl font-black md:text-6xl">Tech courses in Kenya that start from zero</h1>
          <p className="mt-6 max-w-2xl text-lg">Study software engineering, data science or cyber security online in 2 months, or join practical computer, design and CAD classes in Kikuyu.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/apply/" className={gold}>Apply now</Link>
            <a href="https://wa.me/254726152560" className="rounded-sm border border-gold px-6 py-3 font-bold">Ask on WhatsApp</a>
          </div>
          <p className="mt-6 text-gold">Next online intake: <NextIntake /></p>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={h2}>Online courses</h2>
        <p className="mt-3 max-w-2xl">Live, fully remote introductory classes. Each takes 2 months and costs KES 36,000, in two installments of KES 18,000.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {online.map((c) => (
            <article key={c.name} className="border-t-4 border-gold pt-4">
              <h3 className="text-xl font-bold">{c.name} course</h3>
              <p className="my-3">{c.text}</p>
              <Link href={c.href} className="font-bold underline decoration-gold decoration-2">View the {c.name} course</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-gold/40">
        <div className={wrap}>
          <h2 className={h2}>In-person computer courses in Kikuyu</h2>
          <ul className="mt-8 divide-y divide-gold/40">
            {campus.map((c) => (
              <li key={c.name} className="grid gap-2 py-6 md:grid-cols-[2fr_3fr_1fr] md:gap-8">
                <h3 className="text-xl font-bold"><Link href={c.href}>{c.name}</Link></h3>
                <p>{c.text}</p>
                <p className="font-bold">{c.fee}<span className="block font-normal">{c.time}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} grid gap-12 md:grid-cols-2`}>
        <div>
          <h2 className={h2}>What you need for online courses</h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-gold">
            {requirements.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <div>
          <h2 className={h2}>Department of Linguistics</h2>
          <p className="mt-6">Language classes in French, English, German and Arabic. Contact us for class details and fees.</p>
          <Link href="/contact-us/" className={`${gold} mt-6`}>Enquire about languages</Link>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className={wrap}>
          <h2 className={h2}>Frequently asked questions</h2>
          <div className="mt-8 max-w-3xl divide-y divide-gold/40">
            {faqs.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-2">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10">Call <a href="tel:+254726152560" className="text-gold">+254 726 152 560</a> or <a href="tel:+254702106527" className="text-gold">+254 702 106 527</a>, or visit May House, Suite 1C, Kikuyu Town.</p>
        </div>
      </section>
    </main>
  );
}
