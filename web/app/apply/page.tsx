import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = {
  title: "Apply for a Course | Morgan Technical Training",
  description: "Apply for software engineering, data science, cyber security, computer packages, design, CAD or SPSS courses at Morgan Technical Training.",
  alternates: { canonical: "/apply/" },
};

export default function Apply() {
  return (
    <main className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-black md:text-5xl">Apply for a course</h1>
        <p className="mt-5 text-lg">Fill in your details and choose a course. No degree is needed.</p>
        <p className="mt-6 border-l-4 border-gold pl-4">Questions first? Call <a href="tel:+254726152560" className="font-bold">+254 726 152 560</a> or email <a href="mailto:morgantechnical72@gmail.com" className="font-bold break-all">morgantechnical72@gmail.com</a>.</p>
      </div>
      <ApplyForm />
    </main>
  );
}
