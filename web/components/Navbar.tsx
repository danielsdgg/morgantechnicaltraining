"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const groups = [
  {
    title: "Online courses",
    links: [
      { label: "Software Engineering", href: "/software-engineering-course/" },
      { label: "Data Science", href: "/data-science-online-course/" },
      { label: "Cyber Security", href: "/cyber-security-online-course/" },
    ],
  },
  {
    title: "In-person courses",
    links: [
      { label: "Applied Computing", href: "/courses/applied-computing/", note: "Computer packages, ideal after high school" },
      { label: "Graphics Design", href: "/courses/graphics-design/" },
      { label: "CAD Systems", href: "/courses/cad-systems/" },
      { label: "SPSS", href: "/courses/spss/" },
    ],
  },
];

const row = "group/row flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-white transition-colors hover:bg-gold hover:text-black focus-visible:bg-gold focus-visible:text-black";
const linkStyle = "rounded-full px-4 py-2 font-bold text-white transition hover:bg-gold hover:text-black hover:shadow-[0_0_20px_rgba(207,154,52,0.6)] focus-visible:bg-gold focus-visible:text-black";

export default function Navbar({ intake }: { intake: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [courses, setCourses] = useState(false);
  const header = useRef<HTMLElement>(null);
  const pointer = useRef("");
  const close = () => {
    setMenu(false);
    setCourses(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onClick = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, []);

  const courseGroups = (
    <>
      {groups.map((g) => (
        <div key={g.title}>
          <p className="mb-2 px-3 text-sm font-bold text-gold">{g.title}</p>
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={row}>
                  <span className="font-bold">
                    {l.label}
                    {"note" in l && <span className="block text-sm font-normal">{l.note}</span>}
                  </span>
                  <span aria-hidden className="opacity-0 transition group-hover/row:translate-x-1 group-hover/row:opacity-100">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link href="/linguistics/" onClick={close} className="group/card block self-stretch rounded-md bg-gold p-6 text-black transition-colors hover:bg-white">
        <span className="block text-2xl font-black">Department of Linguistics</span>
        <span className="mt-3 block">Language classes to help you communicate with confidence in study, work and travel.</span>
        <span className="mt-6 inline-block border-b-2 border-black font-bold transition-transform group-hover/card:translate-x-1">Explore the department</span>
      </Link>
    </>
  );

  const mainLinks = (
    <>
      <Link href="/about-us/" onClick={close} className={linkStyle}>About</Link>
      <Link href="/blog/" onClick={close} className={linkStyle}>Blog</Link>
      <Link href="/contact-us/" onClick={close} className={linkStyle}>Contact</Link>
    </>
  );

  return (
    <>
      <div className="bg-white text-sm text-black">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-4 py-2">
          <p>Next online intake: <span className="font-bold">{intake}</span></p>
          <p className="hidden gap-6 md:flex">
            <a href="tel:+254726152560" className="underline-offset-4 hover:underline hover:decoration-gold hover:decoration-2">+254 726 152 560</a>
            <a href="https://wa.me/254726152560" className="underline-offset-4 hover:underline hover:decoration-gold hover:decoration-2">WhatsApp us</a>
          </p>
        </div>
      </div>

      <header
        ref={header}
        onPointerLeave={(e) => e.pointerType === "mouse" && setCourses(false)}
        className="sticky top-0 z-50 bg-black shadow-[0_8px_30px_rgba(0,0,0,0.45)] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-gradient-to-r after:from-transparent after:via-gold after:to-transparent"
      >
        <nav aria-label="Main" className="mx-auto flex h-24 max-w-6xl items-center justify-between gap-3 px-4">
          <Link href="/" onClick={close} className="group flex shrink-0 items-center">
            <Image src="/morgan-logo-transparent.png" alt="Morgan Technical Training home" width={738} height={236} priority sizes="200px" className="h-10 w-auto transition group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(207,154,52,0.7)] motion-reduce:transform-none sm:h-14" />
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-gold/40 p-1.5 lg:flex">
            <Link href="/" onClick={close} className={linkStyle}>Home</Link>
            <button
              type="button"
              aria-expanded={courses}
              onPointerEnter={(e) => e.pointerType === "mouse" && setCourses(true)}
              onPointerDown={(e) => (pointer.current = e.pointerType)}
              onClick={(e) => setCourses(e.detail > 0 && pointer.current === "mouse" ? true : !courses)}
              className={`${linkStyle} ${courses ? "!bg-gold !text-black" : ""}`}
            >
              Courses <span aria-hidden className={`inline-block transition-transform ${courses ? "rotate-180" : ""}`}>▾</span>
            </button>
            {mainLinks}
          </div>

          <div className="flex items-center gap-2">
            <Link href="/apply/" onClick={close} className="rounded-full bg-gold px-5 py-2.5 font-black text-black transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_24px_rgba(207,154,52,0.7)] motion-reduce:transform-none">
              Apply now
            </Link>
            <button type="button" aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)} className="rounded-md p-2 text-2xl text-white transition-colors hover:bg-gold hover:text-black lg:hidden">
              {menu ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {courses && (
          <div className="absolute inset-x-0 top-full z-10 hidden border-b-4 border-gold bg-black shadow-2xl lg:block">
            <div className="mx-auto grid max-w-6xl grid-cols-3 gap-8 px-4 py-8">{courseGroups}</div>
          </div>
        )}

        {menu && (
          <div className="flex max-h-[calc(100dvh-10rem)] flex-col gap-1 overflow-y-auto px-4 pb-6 lg:hidden">
            <Link href="/" onClick={close} className={linkStyle}>Home</Link>
            <details>
              <summary className={`${linkStyle} cursor-pointer`}>Courses</summary>
              <div className="space-y-6 rounded-md bg-black p-3">{courseGroups}</div>
            </details>
            {mainLinks}
          </div>
        )}
      </header>
    </>
  );
}
