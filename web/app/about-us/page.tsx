import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Morgan Technical Training | Computer College in Kikuyu",
  description: "Founded in 2023 by Leonard Kuria, Morgan Technical Training offers computer and tech courses in Kikuyu Town and online across Kenya.",
  alternates: { canonical: "/about-us/" },
};

const reasons = [
  ["Industry-led training", "Learn from people who work with technology, led by a founder with industry expertise."],
  ["Global tech skills", "Study tools and technologies used around the world, from React and Python to AutoCAD."],
  ["Career-ready talent", "Practical exercises and project work help you turn lessons into usable skills."],
  ["Affordable tuition", "Courses start from KES 3,500, and online courses can be paid in two installments."],
];

const offers = [
  ["Online courses", "Introductory Software Engineering, Data Science and Cyber Security, taught live over 2 months."],
  ["In-person courses", "Applied Computing (computer packages), Graphics Design, CAD Systems and SPSS in Kikuyu."],
  ["Department of Linguistics", "Language classes for communication in study, work and travel."],
];

const wrap = "mx-auto max-w-6xl px-4 py-16";
const h2 = "text-3xl font-black";

export default function About() {
  return (
    <main>
      <section className="bg-black text-white">
        <div className={`${wrap} md:py-24`}>
          <h1 className="max-w-3xl text-4xl font-black md:text-6xl">About Morgan Technical Training</h1>
          <p className="mt-6 max-w-2xl text-lg">Born from a passion to transform lives through technology. We bridge the gap between ambition and opportunity with in-demand skills.</p>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 md:grid-cols-2`}>
        <div className="space-y-4">
          <h2 className={h2}>Our story</h2>
          <p>Morgan Technical Training started in 2023. It was founded by Leonard Kuria, an industry expert, to equip students to thrive in the global tech landscape.</p>
          <p>Daniel, a software developer, has worked with him to build the school’s digital presence and to train students.</p>
          <p>Our Applied Computing course has been especially popular, with hundreds of students trained. It suits school leavers and anyone new to computers.</p>
        </div>
        <Image src="/images/computer-class-kikuyu.jpeg" alt="Students learning on laptops in a Morgan Technical Training classroom in Kikuyu" width={1280} height={590} sizes="(min-width: 768px) 50vw, 100vw" className="rounded-lg border-b-4 border-gold" />
      </section>

      <section className="bg-black text-white">
        <div className={wrap}>
          <h2 className={h2}>Why choose us</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([t, d]) => (
              <div key={t} className="rounded-lg border border-gold/50 p-6 transition hover:-translate-y-1 hover:bg-gold hover:text-black motion-reduce:transform-none">
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="mt-3">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 md:grid-cols-2`}>
        <Image src="/images/design-class-kikuyu.jpeg" alt="Students practising design software on laptops at Morgan Technical Training" width={1280} height={590} sizes="(min-width: 768px) 50vw, 100vw" className="rounded-lg border-b-4 border-gold" />
        <div>
          <h2 className={h2}>What we offer</h2>
          {offers.map(([t, d]) => (
            <div key={t} className="mt-5 border-l-4 border-gold pl-4">
              <h3 className="font-bold">{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/40">
        <div className={wrap}>
          <h2 className={h2}>Visit us in Kikuyu</h2>
          <p className="mt-4">May House, 1st Floor, Suite 1C, Kikuyu Town. Open 8:00 am to 5:00 pm.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="https://maps.app.goo.gl/e3FzQNvme7hwsykv9" className="rounded-full border-2 border-black px-6 py-3 font-bold hover:bg-black hover:text-gold">Get directions</a>
            <Link href="/apply/" className="rounded-full bg-gold px-6 py-3 font-bold hover:bg-black hover:text-gold">Apply now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
