import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const path = "/courses/applied-computing/";
const url = `https://morgantechnicaltraining.co.ke${path}`;
const title = "Computer Packages Course in Kikuyu | KES 5,000, 4 Weeks";
const description = "Computer packages classes in Kikuyu, Kiambu: Word, Excel, PowerPoint, Access, internet and email. Ideal after KCSE. 4 weeks, KES 5,000, certificate.";
const photo = "/images/computer-class-kikuyu.jpeg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [photo], locale: "en_KE", siteName: "Morgan Technical Training" },
};

// Draft topic list: confirm with the tutor before publishing
const topics = [
  ["Introduction to computers", "Parts of a computer, hardware and software, typing, Windows and file management."],
  ["Microsoft Word", "Type and format letters, CVs, reports and school or office documents."],
  ["Microsoft Excel", "Spreadsheets, tables, formulas and charts for budgets, records and sales."],
  ["Microsoft PowerPoint", "Design clear slides and give confident presentations."],
  ["Microsoft Access", "Database basics: store, search and report information."],
  ["Internet and email", "Browse safely, search well, send attachments and apply for services online."],
];

const audience = [
  ["School leavers after KCSE", "Build computer skills while you wait to join college or university."],
  ["Complete beginners", "Start from zero, even if you have never used a computer."],
  ["Job seekers", "Add practical computer literacy and a certificate to your CV."],
  ["Workers and business owners", "Handle documents, records and email with less help."],
];

const faqs = [
  ["How much is the computer packages course?", "KES 5,000 for the whole course. There is no installment plan."],
  ["How long does the course take?", "One month (4 weeks)."],
  ["Will I get a certificate?", "Yes, you receive a certificate after completing the course."],
  ["Can I join after Form Four with no computer experience?", "Yes. The course is designed for school leavers and beginners."],
  ["Where are the computer classes?", "In person at May House, 1st Floor, Suite 1C, Kikuyu Town, Kiambu County."],
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Applied Computing (Computer Packages) Course",
  description,
  url,
  image: `https://morgantechnicaltraining.co.ke${photo}`,
  teaches: topics.map(([t]) => t),
  provider: {
    "@type": "EducationalOrganization", name: "Morgan Technical Training", telephone: "+254726152560",
    address: { "@type": "PostalAddress", streetAddress: "May House, 1st Floor, Suite 1C", addressLocality: "Kikuyu", addressRegion: "Kiambu", addressCountry: "KE" },
  },
  offers: { "@type": "Offer", price: 5000, priceCurrency: "KES", category: "Paid" },
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", courseWorkload: "P4W" },
};

const wrap = "mx-auto max-w-6xl px-4 py-16";
const h2 = "text-3xl font-black";
const button = "inline-block rounded-full bg-gold px-6 py-3 font-black text-black transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transform-none";

export default function AppliedComputing() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-black text-white">
        <div className={`${wrap} md:py-24`}>
          <h1 className="max-w-3xl text-4xl font-black md:text-6xl">Computer packages course in Kikuyu</h1>
          <p className="mt-6 max-w-2xl text-lg">Our Applied Computing course gives you practical computer skills in 4 weeks, for KES 5,000, with a certificate on completion.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/apply/" className={button}>Apply now</Link>
            <a href="https://wa.me/254726152560" className="rounded-full border border-gold px-6 py-3 font-bold hover:bg-white hover:text-black">Ask about class times</a>
          </div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 md:grid-cols-2`}>
        <div className="space-y-4">
          <h2 className={h2}>Basic computer classes for beginners</h2>
          <p>Computer skills are useful in college, at work and in business. This basic computer course teaches you through hands-on practice in our Kikuyu classroom.</p>
          <p>Looking for computer classes near you in Kiambu County or near Nairobi? Visit us at May House, Kikuyu Town, between 8:00 am and 5:00 pm.</p>
        </div>
        <Image src={photo} alt="Computer packages class at Morgan Technical Training in Kikuyu" width={1280} height={590} sizes="(min-width: 768px) 50vw, 100vw" className="rounded-lg border-b-4 border-gold" />
      </section>

      <section className="bg-black text-white">
        <div className={wrap}>
          <h2 className={h2}>What you will learn</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(([t, d]) => (
              <div key={t} className="rounded-lg border border-gold/50 p-6 transition hover:bg-gold hover:text-black">
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="mt-3">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={h2}>Who should take this computer course?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {audience.map(([t, d]) => (
            <div key={t} className="border-l-4 border-gold pl-4">
              <h3 className="font-bold">{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/40">
        <div className={wrap}>
          <h2 className={h2}>Computer course fees, duration and questions</h2>
          <div className="mt-8 max-w-3xl divide-y divide-gold/40">
            {faqs.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-2">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8">Next step: design skills with our <Link href="/courses/graphics-design/" className="font-bold underline decoration-gold decoration-2">graphics design course</Link>.</p>
          <Link href="/apply/" className={`${button} mt-6`}>Apply for computer packages</Link>
        </div>
      </section>
    </main>
  );
}
