import Image from "next/image";
import Link from "next/link";
import { campus, online } from "@/app/courses";

const link = "inline-block py-1 transition hover:translate-x-1 hover:text-gold";
const social = [
  ["Facebook", "https://www.facebook.com/morgantechnicaltraining/"],
  ["Instagram", "https://www.instagram.com/morgan_technical_training/"],
  ["LinkedIn", "https://www.linkedin.com/company/morgan-technical-training/"],
  ["X", "https://x.com/TechnicalM16539"],
];

function Column({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h2 className="mb-3 font-bold text-gold">{title}</h2>
      <ul>
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className={link}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-gold bg-black text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/morgan-logo-transparent.png" alt="Morgan Technical Training" width={738} height={236} sizes="220px" className="h-16 w-auto" />
          <address className="mt-5 not-italic">
            May House, 1st Floor, Suite 1C, Kikuyu Town<br />
            Open 8:00 am to 5:00 pm<br />
            <a href="tel:+254726152560" className={link}>+254 726 152 560</a><br />
            <a href="tel:+254702106527" className={link}>+254 702 106 527</a><br />
            <a href="https://wa.me/254726152560" className={link}>WhatsApp us</a><br />
            <a href="mailto:morgantechnical72@gmail.com" className={`${link} break-all`}>morgantechnical72@gmail.com</a>
          </address>
        </div>
        <Column title="Online courses" links={online.map((c) => [c.name, c.href])} />
        <Column title="In-person courses" links={campus.map((c) => [c.name, c.href])} />
        <Column title="School" links={[["About us", "/about-us/"], ["Department of Linguistics", "/linguistics/"], ["Blog", "/blog/"], ["Contact us", "/contact-us/"], ["Apply now", "/apply/"]]} />
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 border-t border-gold/30 px-4 py-5 text-sm">
        <p>© Morgan Technical Training</p>
        <p className="flex gap-5">
          {social.map(([n, h]) => <a key={n} href={h} className="hover:text-gold">{n}</a>)}
        </p>
      </div>
    </footer>
  );
}
