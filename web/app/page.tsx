import Image from "next/image";
import { Faqs, button, card, h2, wrap } from "@/components/PageParts";
import type { Metadata } from "next";
import Link from "next/link";
import NextIntake from "@/components/NextIntake";
import { campus, online } from "./courses";

export const metadata: Metadata = {
  title: "Computer College in Kikuyu & Online Tech Courses in Kenya",
  description: "Morgan Technical Training: software engineering, data science and cyber security courses online, plus computer packages, graphic design, CAD and SPSS in Kikuyu.",
  keywords: ["computer college in Kikuyu", "tech courses in Kenya", "online coding classes Kenya", "software engineering course", "data science course", "cyber security course", "computer packages in Kikuyu", "graphic design course", "AutoCAD training", "SPSS training", "Morgan Technical Training"],
  alternates: { canonical: "/" },
};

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

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-black text-white">
        <Image src="/images/design-class-kikuyu.jpeg" alt="Students training in person on laptops at Morgan Technical Training, Kikuyu" fill priority sizes="100vw" className="zoom -z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/30" />
        <div className="rise mx-auto w-full max-w-6xl px-4 pb-32 pt-20">
          <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">Your future in tech <span className="block text-gold">starts here</span></h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">Computer and tech courses taught live online across Kenya, and in person at our Kikuyu Town campus.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/apply/" className={button}>Apply now</Link>
            <a href="#courses" className="rounded-full border-2 border-white px-6 py-3 font-bold transition-colors hover:bg-white hover:text-black">Explore courses</a>
          </div>
          <p className="mt-8 inline-block border-l-4 border-gold pl-4">Next online intake<br /><span className="text-xl font-black text-gold"><NextIntake /></span></p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-20 grid max-w-6xl gap-4 px-4 md:grid-cols-3">
        {[["Study online", "Software engineering, data science and cyber security.", "#courses"], ["Train in person", "Computer packages, design, CAD and SPSS in Kikuyu.", "#in-person"], ["Learn languages", "Our Department of Linguistics.", "/linguistics/"]].map(([t, d, href]) => (
          <Link key={t} href={href} className="group rounded-2xl border-t-8 border-gold bg-white p-6 text-black shadow-2xl transition hover:-translate-y-2 hover:bg-gold motion-reduce:transform-none">
            <span className="flex justify-between text-2xl font-black">{t}<span aria-hidden className="transition group-hover:translate-x-2">→</span></span>
            <span className="mt-2 block">{d}</span>
          </Link>
        ))}
      </div>

      <section id="courses" className={`${wrap} scroll-mt-28`}>
        <h2 className={h2}>Online tech courses in Kenya</h2>
        <p className="mt-3 max-w-2xl">Live, tutor-led classes over 2 months. KES 36,000 each, in two installments of KES 18,000.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {online.map((c, i) => (
            <Link key={c.name} href={c.href} className="reveal group flex min-h-80 flex-col rounded-3xl border border-gold/40 bg-black p-8 text-white transition-shadow hover:shadow-[0_0_40px_rgba(207,154,52,0.55)]">
              <span aria-hidden className="text-6xl font-black text-gold">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-black">{c.name} course</h3>
              <p className="my-4">{c.text}</p>
              <span className="mt-auto font-bold text-gold">View course <span aria-hidden className="inline-block transition group-hover:translate-x-2">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="in-person" className="scroll-mt-28 bg-gold text-black">
        <div className={wrap}>
          <h2 className={h2}>In-person computer training courses</h2>
          <p className="mt-4 max-w-2xl text-lg">These courses are taught face to face in our classroom at May House, 1st Floor, Suite 1C, Kikuyu Town.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {campus.map((c) => (
              <Link key={c.name} href={c.href} className="reveal group flex flex-col rounded-2xl bg-white p-6 transition-colors hover:bg-black hover:text-white">
                <span className="self-start rounded-full bg-black px-3 py-1 text-sm font-bold text-gold">In-person training</span>
                <h3 className="mt-4 text-2xl font-black">{c.name}</h3>
                <p className="my-3">{c.text}</p>
                <p className="mt-auto flex justify-between border-t border-gold pt-3 font-black"><span>{c.fee}</span><span>{c.time}</span></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 md:grid-cols-2`}>
        <Image src="/images/computer-class-kikuyu.jpeg" alt="Learners practising on laptops during computer packages and design training" width={1280} height={590} sizes="(min-width: 768px) 50vw, 100vw" className="reveal rounded-3xl border-b-8 border-gold" />
        <div className="reveal">
          <h2 className={h2}>Why Morgan Technical Training</h2>
          <p className="mt-5">Founded in 2023 by an industry expert, we bridge the gap between ambition and opportunity. Hundreds of students have taken our Applied Computing course.</p>
          <p className="mt-4">You learn by doing, at a fee that is clear from the start.</p>
          <Link href="/about-us/" className={`${button} mt-6`}>Our story</Link>
        </div>
      </section>

      <section className="border-y border-gold/40">
        <div className={wrap}>
          <h2 className={h2}>Department of Linguistics</h2>
          <p className="mt-4 max-w-2xl">Language classes to help you communicate with confidence in study, work and travel.</p>
          <Link href="/linguistics/" className={`${button} mt-6`}>Explore the department</Link>
        </div>
      </section>

      <Faqs items={faqs} />

      <section className="bg-gold text-black">
        <div className={`${wrap} text-center`}>
          <h2 className={h2}>Ready to start your tech journey?</h2>
          <p className="mt-4">Visit May House, Suite 1C, Kikuyu Town, or call +254 726 152 560.</p>
          <Link href="/apply/" className="mt-6 inline-block rounded-full bg-black px-8 py-4 font-black text-white transition hover:-translate-y-1">Apply today</Link>
        </div>
      </section>
    </main>
  );
}
