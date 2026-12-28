import type { Metadata } from "next";
import Link from "next/link";
import { Faqs, Hero, button, card, h2, wrap } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Contact Morgan Technical Training | Kikuyu Town",
  description: "Call, WhatsApp, email or visit Morgan Technical Training at May House, Kikuyu Town. Open 8 am to 5 pm. Ask about computer and tech courses.",
  alternates: { canonical: "/contact-us/" },
};

const ways = [
  ["Call us", "+254 726 152 560", "tel:+254726152560"],
  ["Second line", "+254 702 106 527", "tel:+254702106527"],
  ["WhatsApp", "Chat with us", "https://wa.me/254726152560"],
  ["Email", "morgantechnical72@gmail.com", "mailto:morgantechnical72@gmail.com"],
];

export default function Contact() {
  return (
    <main>
      <Hero title="Contact us" text="Have a question about a course, fees or your next step? Talk to us or visit our Kikuyu classroom.">
        <a href="https://wa.me/254726152560" className={button}>Chat on WhatsApp</a>
      </Hero>
      <section className={`${wrap} grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
        {ways.map(([t, v, href]) => (
          <a key={t} href={href} className={card}>
            <span className="block text-xl font-black">{t}</span>
            <span className="mt-2 block break-all">{v}</span>
          </a>
        ))}
      </section>
      <section className="bg-black text-white">
        <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
          <div className="reveal">
            <h2 className={h2}>Visit our campus</h2>
            <p className="mt-5">May House, 1st Floor, Suite 1C<br />Kikuyu Town, Kiambu County<br />Open 8:00 am to 5:00 pm</p>
            <a href="https://maps.app.goo.gl/e3FzQNvme7hwsykv9" className={`${button} mt-6`}>Get directions</a>
          </div>
          <iframe title="Map showing May House, Kikuyu Town" src="https://www.google.com/maps?q=May+House,+Kikuyu+Town,+Kenya&output=embed" loading="lazy" className="h-80 w-full rounded-2xl border-4 border-gold" />
        </div>
      </section>
      <section className={wrap}>
        <h2 className={h2}>Before you get in touch</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[["Choose a course", "Look through our online and in-person courses."], ["Ask your questions", "Tell us your goals, experience and preferred start time."], ["Apply", "Send your application online by email and WhatsApp."]].map(([t, d], i) => (
            <div key={t} className={card}>
              <span className="text-4xl font-black">{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2">{d}</p>
            </div>
          ))}
        </div>
        <Link href="/apply/" className={`${button} mt-8`}>Apply now</Link>
      </section>
      <Faqs items={[["Can I visit before applying?", "Yes, you are welcome during opening hours. Call ahead so we can attend to you."], ["Do you offer online classes?", "Yes: Software Engineering, Data Science and Cyber Security are taught live online."], ["How do I apply?", "Use the application form, or call or WhatsApp us."]]} />
    </main>
  );
}
