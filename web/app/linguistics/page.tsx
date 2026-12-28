import type { Metadata } from "next";
import Link from "next/link";
import { Faqs, Hero, button, card, h2, wrap } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Department of Linguistics | Language Classes in Kikuyu",
  description: "Language classes at Morgan Technical Training in Kikuyu. Build speaking, listening, reading and writing skills for study, work and travel.",
  alternates: { canonical: "/linguistics/" },
};

// Draft content: confirm with the department before publishing
const skills = [
  ["Speaking", "Practise real conversations and grow your confidence."],
  ["Listening", "Understand everyday speech, instructions and discussions."],
  ["Reading", "Follow messages, documents and study materials."],
  ["Writing", "Write clear messages, emails and simple reports."],
];
const audience = [
  ["Students", "Prepare for study opportunities that call for another language."],
  ["Professionals", "Communicate with colleagues, clients and visitors."],
  ["Travellers", "Get ready to manage daily situations abroad."],
];

export default function Linguistics() {
  return (
    <main>
      <Hero title="Department of Linguistics" text="Language classes that help you communicate with confidence in study, work and travel.">
        <Link href="/contact-us/" className={button}>Enquire now</Link>
        <a href="https://wa.me/254726152560" className="rounded-full border border-gold px-6 py-3 font-bold transition-colors hover:bg-white hover:text-black">Ask on WhatsApp</a>
      </Hero>
      <section className={`${wrap} reveal`}>
        <h2 className={h2}>Why learn a new language?</h2>
        <p className="mt-5 max-w-3xl text-lg">A new language opens up people, places and opportunities. Our department focuses on practical communication, so what you learn in class is something you can use.</p>
      </section>
      <section className="bg-black text-white">
        <div className={wrap}>
          <h2 className={h2}>Skills you will build</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(([t, d]) => (
              <div key={t} className={card}><h3 className="text-xl font-black">{t}</h3><p className="mt-2">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className={wrap}>
        <h2 className={h2}>Who it is for</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {audience.map(([t, d]) => (
            <div key={t} className={card}><h3 className="text-xl font-black">{t}</h3><p className="mt-2">{d}</p></div>
          ))}
        </div>
      </section>
      <Faqs items={[["What are the fees and duration?", "Contact us and we will guide you."], ["When and how are classes held?", "Ask us about class times and how lessons are delivered."], ["Do I need previous knowledge?", "Tell us your current level so we can advise you."]]} />
    </main>
  );
}
