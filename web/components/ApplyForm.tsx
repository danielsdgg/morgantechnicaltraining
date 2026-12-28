"use client";

import { useState, type FormEvent } from "react";
import { campus, online } from "@/app/courses";

// Paste your free key from https://web3forms.com (created with the school email)
const ACCESS_KEY = "1c2ac2af-4500-4941-9063-0da0de949bad";

const courses = [...online.map((c) => c.name), ...campus.map((c) => c.name), "Department of Linguistics"];
const field = "mt-1 block w-full rounded-md border border-black/30 bg-white p-3 text-black";

export default function ApplyForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [whatsapp, setWhatsapp] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = `New application\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nCourse: ${data.course}\nMessage: ${data.message || "-"}`;
    setWhatsapp(`https://wa.me/254726152560?text=${encodeURIComponent(text)}`);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: ACCESS_KEY, subject: `Application: ${data.course} - ${data.name}` }),
      });
      const result = await res.json();
      setStatus(result.success ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent" || status === "failed") {
    return (
      <div role="status" className="rounded-lg border-2 border-gold p-6">
        <h2 className="text-2xl font-black">{status === "sent" ? "Application emailed" : "The email did not send"}</h2>
        <p className="mt-3">
          {status === "sent" ? "We have your details. You can also send them to us on WhatsApp for a quicker follow-up." : "Please send your application on WhatsApp instead. Your details are already filled in."}
        </p>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-full bg-gold px-6 py-3 font-black text-black">
          Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block font-bold">Full name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="block font-bold">Phone number<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
      <label className="block font-bold">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="block font-bold">
        Course
        <select name="course" required defaultValue="" className={field}>
          <option value="" disabled>Choose a course</option>
          {courses.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="block font-bold">Message (optional)<textarea name="message" rows={3} className={field} /></label>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="flex gap-3">
        <input type="checkbox" required />
        <span>I agree that Morgan Technical Training may use these details to contact me about my application. They are sent by email through Web3Forms.</span>
      </label>
      <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-gold px-6 py-3 font-black text-black transition hover:bg-black hover:text-gold disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send application"}
      </button>
    </form>
  );
}
