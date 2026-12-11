"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services, budgets, timelines } from "@/lib/content";

const MAX_FILE = 4 * 1024 * 1024;

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const started = useRef(Date.now());

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("attachment");
    if (file instanceof File && file.size > MAX_FILE) {
      setStatus("error");
      setError("Attachments must be under 4 MB. Please share a link to larger files in your campaign details.");
      return;
    }
    if (picked.length === 0) {
      setStatus("error");
      setError("Please choose at least one collaboration type.");
      return;
    }
    data.set("collaborationTypes", picked.join(", "));
    data.set("elapsed", String(Date.now() - started.current));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("sent");
      form.reset();
      setPicked([]);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const label = "eyebrow block !text-[0.6rem] text-onyx/60";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="border border-onyx/10 bg-white p-10 md:p-14" role="status">
            <p className="eyebrow text-champagne-deep">Inquiry received</p>
            <p className="display mt-4 text-5xl">Thank you.</p>
            <p className="mt-5 max-w-md leading-relaxed text-onyx/70">Your inquiry has been sent to Lesley. You&apos;ll hear back at the business email you provided, usually within a few business days.</p>
            <button onClick={() => setStatus("idle")} className="btn btn-solid mt-8">Send another inquiry</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="grid gap-x-10 gap-y-8 md:grid-cols-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} noValidate={false}>
            {/* Honeypot: hidden from people, attractive to bots */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Company fax<input name="fax" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <label className="block"><span className={label}>Full name *</span><input required name="name" maxLength={120} autoComplete="name" className="field" placeholder="Your name" /></label>
            <label className="block"><span className={label}>Company or brand *</span><input required name="company" maxLength={160} autoComplete="organization" className="field" placeholder="Brand, agency or studio" /></label>
            <label className="block"><span className={label}>Business email *</span><input required type="email" name="email" maxLength={200} autoComplete="email" className="field" placeholder="you@company.com" /></label>
            <label className="block"><span className={label}>Website or social</span><input name="website" maxLength={300} autoComplete="url" className="field" placeholder="https://" /></label>

            <fieldset className="md:col-span-2">
              <legend className={label}>Collaboration type *</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {services.map((s) => {
                  const on = picked.includes(s);
                  return (
                    <button type="button" key={s} aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== s) : [...picked, s])} className={`border px-4 py-2.5 text-xs tracking-wide transition ${on ? "border-onyx bg-onyx text-ivory" : "border-onyx/20 hover:border-onyx"}`}>
                      {s}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block"><span className={label}>Proposed budget</span>
              <select name="budget" className="field" defaultValue=""><option value="" disabled>Select a range</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
            </label>
            <label className="block"><span className={label}>Project timeline</span>
              <select name="timeline" className="field" defaultValue=""><option value="" disabled>Select a timeline</option>{timelines.map((b) => <option key={b}>{b}</option>)}</select>
            </label>

            <label className="block md:col-span-2"><span className={label}>Campaign details *</span>
              <textarea required name="details" rows={5} maxLength={5000} className="field resize-y" placeholder="Tell me about the campaign, deliverables, usage rights, location and dates." />
            </label>

            <label className="block md:col-span-2"><span className={label}>Attachment (optional · PDF, JPG, PNG · up to 4 MB)</span>
              <input type="file" name="attachment" accept=".pdf,.jpg,.jpeg,.png,.webp" className="mt-3 block w-full text-sm file:mr-4 file:border-0 file:bg-onyx file:px-4 file:py-2.5 file:text-xs file:uppercase file:tracking-[0.2em] file:text-ivory" />
            </label>

            <label className="flex items-start gap-3 text-sm text-onyx/70 md:col-span-2">
              <input required type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[#101010]" />
              <span>I agree that my details may be used to respond to this inquiry, as described in the <a href="/privacy" className="underline">Privacy Policy</a>.</span>
            </label>

            <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center">
              <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send Inquiry"}
              </button>
              {status === "error" && <p role="alert" className="text-sm text-[#9b2c2c]">{error}</p>}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
