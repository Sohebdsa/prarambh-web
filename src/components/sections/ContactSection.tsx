"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Building2, HandHeart, LogIn, Mail, MapPin, Phone, School, Send, UserRound } from "lucide-react";
import { finalCta, foundation, links } from "@/lib/content";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const roles = [
  { id: "school", label: "School", Icon: School },
  { id: "educator", label: "Educator", Icon: UserRound },
  { id: "partner", label: "Partner", Icon: Building2 },
] as const;

type RoleId = (typeof roles)[number]["id"];

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  textarea,
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  /** Lets the phone offer saved name / email / organisation from its autofill. */
  autoComplete?: string;
}) {
  const shared =
    "peer w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 pb-3 pt-7 text-paper outline-none transition placeholder:text-transparent focus:border-highlight/70 focus:bg-white/[0.07]";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} rows={4} placeholder={label} enterKeyHint="enter" autoCapitalize="sentences" value={value} required={required} onChange={(e) => onChange(e.target.value)} className={cn(shared, "resize-none")} />
      ) : (
        <input id={id} type={type} placeholder={label} autoComplete={autoComplete} enterKeyHint="next" autoCapitalize={type === "email" ? "none" : "words"} autoCorrect={type === "email" ? "off" : undefined} spellCheck={type === "email" ? false : undefined} value={value} required={required} onChange={(e) => onChange(e.target.value)} className={shared} />
      )}
      <label
        htmlFor={id}
        className="mono-tag pointer-events-none absolute left-4 top-2.5 text-[11px] text-white/70 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-[13px] peer-focus:top-2.5 peer-focus:text-[11px] peer-focus:text-highlight"
      >
        {label}
      </label>
    </div>
  );
}

export function ContactSection() {
  const [role, setRole] = useState<RoleId>("school");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const orgLabel = role === "partner" ? "Organisation" : "School name";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const roleLabel = roles.find((r) => r.id === role)?.label ?? "";
    const subject = `Project Prarambh enquiry (${roleLabel})${org ? ` - ${org}` : ""}`;
    const body = [`Name: ${name}`, `${orgLabel}: ${org}`, `Email: ${email}`, `I am a: ${roleLabel}`, "", message].join("\n");
    window.location.href = `mailto:${foundation.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-obsidian py-28 text-paper md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionTag index="09" tone="dark">
          Get Involved
        </SectionTag>
        <MaskedTextReveal
          className="display mt-6 max-w-5xl text-[clamp(2.6rem,6.4vw,6rem)]"
          lines={["Ready to Transform", { text: "Your School?", className: "text-highlight" }]}
        />
        <p className="mt-6 max-w-xl text-lg text-white/75">{finalCta.body}</p>

        <div className="mt-16 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          {/* Pathways */}
          <div className="flex flex-col gap-4">
            <a
              href={links.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] bg-highlight p-7 text-obsidian"
            >
              <div className="flex items-center justify-between">
                <span className="mono-tag text-obsidian/75">Pathway 01</span>
                <ArrowUpRight strokeWidth={1.5} className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
              </div>
              <div>
                <p className="display text-4xl font-extrabold md:text-5xl">{finalCta.cta}</p>
                <p className="mt-2 text-obsidian/75">Free for schools. Complete curriculum at no cost.</p>
              </div>
            </a>
            <a
              href={links.login}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[28px] border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.07]"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                  <LogIn strokeWidth={1.5} className="h-5 w-5" />
                </span>
                <span>
                  <span className="mono-tag block text-white/65">Pathway 02</span>
                  <span className="display text-xl font-bold">School Log In</span>
                  <span className="mt-0.5 block text-sm text-white/70">Already registered? Open the Prarambh portal.</span>
                </span>
              </span>
              <ArrowUpRight strokeWidth={1.5} className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-45" />
            </a>
            <a
              href={links.donate}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.07]"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <HandHeart strokeWidth={1.5} className="h-5 w-5" />
                </span>
                <span>
                  <span className="mono-tag block text-white/65">Pathway 03 / CSR &amp; donors</span>
                  <span className="display text-xl font-bold">Support {foundation.name}</span>
                  <span className="mt-0.5 block text-sm text-white/70">Opens the foundation&apos;s donate page.</span>
                </span>
              </span>
              <ArrowUpRight strokeWidth={1.5} className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-45" />
            </a>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
              <span className="mono-tag text-white/65">About {foundation.name}</span>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{foundation.mission}</p>
              <ul className="mt-5 space-y-4 border-t border-white/10 pt-5 text-sm text-white/80">
                <li>
                  <a href={`mailto:${foundation.email}`} className="flex items-center gap-3 transition hover:text-highlight">
                    <Mail strokeWidth={1.5} className="h-4 w-4 shrink-0 text-highlight" />
                    {foundation.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone strokeWidth={1.5} className="h-4 w-4 shrink-0 text-highlight" />
                  <span>
                    {foundation.phones.map((p, i) => (
                      <span key={p}>
                        {i > 0 && " / "}
                        <a href={`tel:+91${p}`} className="transition hover:text-highlight">
                          {p}
                        </a>
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  <span>{foundation.address}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Enquiry module */}
          <form onSubmit={submit} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-9">
            <p className="mono-tag text-white/65">Send an enquiry</p>
            <p className="display mt-3 text-3xl font-bold">I am a</p>
            <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="I am a">
              {roles.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={role === id}
                  onClick={() => setRole(id)}
                  className={cn(
                    "relative flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-[color,scale] duration-100 active:scale-[0.97]",
                    role === id ? "text-obsidian" : "text-white/70 hover:text-white",
                  )}
                >
                  {role === id && (
                    <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-highlight" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                  )}
                  <span className={cn("absolute inset-0 rounded-full border", role === id ? "border-transparent" : "border-white/15")} />
                  <Icon strokeWidth={1.5} className="relative h-4 w-4" />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-2">
              <Field id="f-name" label="Your name" value={name} onChange={setName} autoComplete="name" required />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={orgLabel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                  <Field id="f-org" label={orgLabel} value={org} onChange={setOrg} autoComplete="organization" required={role !== "educator"} />
                </motion.div>
              </AnimatePresence>
              <div className="md:col-span-2">
                <Field id="f-email" type="email" label="Email" value={email} onChange={setEmail} autoComplete="email" required />
              </div>
              <div className="md:col-span-2">
                <Field id="f-msg" label="Message" value={message} onChange={setMessage} textarea required />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xs text-xs text-white/65">Opens your email app with the enquiry addressed to {foundation.email}.</p>
              <MagneticButton type="submit" variant="light" className="h-13 px-7" ariaLabel="Send enquiry by email">
                <span>Send enquiry</span>
                <Send strokeWidth={1.5} className="h-4 w-4" />
              </MagneticButton>
            </div>
            <AnimatePresence>
              {sent && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-sm text-highlight" role="status">
                  Your email app should now be open with the message ready to send.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
