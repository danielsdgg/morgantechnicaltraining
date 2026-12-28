import Image from "next/image";
import { Faqs, button, h2, wrap } from "@/components/PageParts";
import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import NextIntake from "@/components/NextIntake";

const grotesk = Space_Grotesk({ subsets: ["latin"] });
const mono = JetBrains_Mono({ subsets: ["latin"] });

const url = "https://morgantechnicaltraining.co.ke/software-engineering-course/";
const description = "Online software engineering course in Kenya for beginners. 2 months of live classes in HTML, CSS, JavaScript, React, Python and Flask. KES 36,000.";

export const metadata: Metadata = {
  title: "Software Engineering Course Online in Kenya for Beginners",
  description,
  keywords: ["software engineering course in Kenya", "online coding classes Kenya", "learn programming for beginners", "full stack development course", "web development course", "React course", "Python course", "JavaScript course", "coding school Kikuyu", "software development training Nairobi"],
  alternates: { canonical: "/software-engineering-course/" },
  openGraph: { title: "Online Software Engineering Course in Kenya", description, url: "/software-engineering-course/", images: ["/images/computer-class-kikuyu.jpeg"] },
};

const weeks = [
  ["Weeks 1–2", "Frontend foundations", "Build responsive web pages with HTML, CSS and Tailwind CSS."],
  ["Weeks 3–5", "JavaScript and React", "Learn JavaScript, then build interactive apps with React components, state and hooks."],
  ["Weeks 6–7", "Backend development", "Create server-side applications with Python, Flask and SQLite3."],
  ["Week 8", "Capstone project", "Connect your frontend and backend, use Git and GitHub, and complete a full-stack project."],
];

const requirements = [
  "A laptop",
  "Stable internet (10 Mbps or more)",
  "Basic computer literacy and file management",
  "Proficiency in written and spoken English",
  "A code editor such as VS Code and a browser such as Chrome",
  "Availability for weekday classes and weekend practice",
  "Willingness to collaborate and follow the code of conduct",
];

const faqs = [
  ["Do I need programming experience or a degree?", "No. The course starts from zero. You only need basic computer literacy and good English."],
  ["Is the course fully online?", "Yes. You attend live classes with a tutor from wherever you are."],
  ["Can I pay in installments?", "Yes. Pay KES 18,000 before classes begin and KES 18,000 after 4 weeks."],
  ["Do I get a certificate?", "Yes, when you successfully complete the course."],
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Introduction to Software Engineering",
  description,
  url,
  provider: { "@type": "EducationalOrganization", name: "Morgan Technical Training", url: "https://morgantechnicaltraining.co.ke" },
  offers: { "@type": "Offer", price: 36000, priceCurrency: "KES", category: "Paid" },
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "P2M" },
};

const tools = ["HTML", "CSS", "Tailwind CSS", "JavaScript", "React", "Python", "Flask", "SQLite3", "Git", "GitHub"];
const outcomes = [
  ["<ui />", "Build web pages", "Create responsive layouts that work on phones and computers."],
  ["{ js }", "Make them interactive", "Write JavaScript and build React components."],
  ["def api():", "Power the backend", "Use Python, Flask and a database to store and serve data."],
  ["git push", "Ship a project", "Manage code with Git and GitHub and complete a full-stack capstone."],
];
const facts = [["duration", "2 months"], ["live_classes", "Mon–Fri, 9:00–10:30 am EAT"], ["fee", "KES 36,000"], ["level", "Beginner"]];
const code = ["const student = {", "  experience: 0,", "  goal: \"software engineer\",", "};", "", "await learn([\"React\", \"Python\"]);", "build(\"your first full-stack app\");"];
const panel = "rounded-xl border border-gold/30 bg-white/5 p-6 transition hover:border-gold hover:shadow-[0_0_30px_rgba(207,154,52,0.35)]";
const tag = `${mono.className} text-gold`;

export default function SoftwareEngineering() {
  return (
    <main className={`${grotesk.className} bg-black text-white`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="grid-bg relative overflow-hidden border-b border-gold/30">
        <div aria-hidden className="drift absolute -right-20 -top-20 size-96 rounded-full bg-gold/25 blur-3xl" />
        <div className={`${wrap} relative grid items-center gap-12 md:py-28 lg:grid-cols-2`}>
          <div className="rise">
            <h1 className="text-4xl font-bold md:text-6xl">Online software engineering course <span className="text-gold">for beginners in Kenya</span></h1>
            <p className="mt-6 text-lg text-white/80">Learn to code in 2 months with live, tutor-led classes. An introduction to full-stack web development, starting from zero.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/apply/" className={button}>Apply now</Link>
              <a href="#curriculum" className="rounded-full border border-gold px-6 py-3 font-bold hover:bg-white hover:text-black">See the curriculum</a>
            </div>
            <p className={`${tag} mt-8 text-sm`}>&gt; next_intake: <NextIntake /><span aria-hidden className="cursor">_</span></p>
          </div>
          <div aria-hidden className={`${mono.className} rise overflow-hidden rounded-xl border border-gold/40 bg-neutral-950 shadow-[0_0_60px_rgba(207,154,52,0.3)]`}>
            <div className="flex gap-2 border-b border-white/10 p-3">
              <span className="size-3 rounded-full bg-gold" /><span className="size-3 rounded-full bg-white/60" /><span className="size-3 rounded-full bg-white/30" />
              <span className="ml-3 text-xs text-white/60">journey.js</span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7">
              {code.map((line, i) => (
                <div key={i} className="rise" style={{ animationDelay: `${0.4 + i * 0.35}s` }}>
                  <span className="mr-4 text-white/30">{i + 1}</span>{line}
                </div>
              ))}
            </pre>
          </div>
        </div>
      </section>

      <dl className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
        {facts.map(([t, d]) => (
          <div key={t} className={panel}><dt className={`${tag} text-sm`}>{t}:</dt><dd className="mt-2 text-lg font-bold">{d}</dd></div>
        ))}
      </dl>

      <div className="overflow-hidden bg-gold py-4 text-black">
        <p className="sr-only">Tools you will learn: {tools.join(", ")}</p>
        <div aria-hidden className={`${mono.className} marquee flex w-max`}>
          {[...tools, ...tools].map((t, i) => <span key={i} className="px-8 text-lg font-bold">{t} /</span>)}
        </div>
      </div>

      <section className={wrap}>
        <h2 className={h2}>What you will be able to do</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(([k, t, d]) => (
            <div key={t} className={`${panel} reveal`}><p aria-hidden className={tag}>{k}</p><h3 className="mt-4 text-xl font-bold">{t}</h3><p className="mt-2 text-white/80">{d}</p></div>
          ))}
        </div>
      </section>

      <section id="curriculum" className="grid-bg scroll-mt-28 border-y border-gold/30">
        <div className={wrap}>
          <h2 className={h2}>Your 8-week coding curriculum</h2>
          <ol className="mt-10 space-y-5">
            {weeks.map(([w, t, d], i) => (
              <li key={w} className="reveal grid gap-4 rounded-xl border border-gold/30 bg-black p-6 hover:border-gold md:grid-cols-[12rem_1fr]">
                <p className={tag}>module_0{i + 1}<span className="block text-sm text-white/60">{w}</span></p>
                <div><h3 className="text-2xl font-bold">{t}</h3><p className="mt-2 text-white/80">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} grid gap-8 md:grid-cols-2`}>
        <div className={panel}>
          <h2 className={h2}>Course requirements</h2>
          <ul className={`mt-6 space-y-3`}>
            {requirements.map((r) => <li key={r} className="flex gap-3"><span aria-hidden className={tag}>[✓]</span>{r}</li>)}
          </ul>
        </div>
        <div className="rounded-xl bg-gold p-8 text-black">
          <h2 className={h2}>Course fees</h2>
          <p className="mt-6 text-5xl font-bold">KES 36,000</p>
          <p className="mt-4">Two installments of KES 18,000: before classes begin and after 4 weeks. Certificate on successful completion.</p>
          <Link href="/apply/" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white hover:-translate-y-1">Reserve your place</Link>
        </div>
      </section>

      <Faqs items={faqs} />

      <p className={wrap}>Also explore our <Link href="/data-science-online-course/" className="font-bold text-gold underline">data science course</Link> and <Link href="/cyber-security-online-course/" className="font-bold text-gold underline">cyber security course</Link>.</p>
    </main>
  );
}
