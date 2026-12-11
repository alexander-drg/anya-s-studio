import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import brushes from "@/assets/contact_brushes.jpeg";
import { ContinuousLine } from "@/components/ContinuousLine";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { contact } from "@/content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Brîndușa Nicolescu" },
      {
        name: "description",
        content:
          "Scrie-i artistei Brîndușa Nicolescu. Trieste, Italia și București, România.",
      },
      { property: "og:title", content: "Contact · Brîndușa Nicolescu" },
      {
        property: "og:description",
        content: "Dacă simți că vrei să afli mai mult, putem începe de aici.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    `${form.subject || "Mesaj de pe site"} · ${form.name || "vizitator"}`,
  )}&body=${encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)}`;

  return (
    <div className="contact-composition relative isolate overflow-hidden">
      <img
        src={brushes}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover blur-[3px]"
        loading="eager"
      />
      <div aria-hidden="true" className="contact-photo-veil absolute inset-0 -z-10" />
      <section className="page-shell grid min-h-[calc(100svh-4.5rem)] gap-10 py-10 md:grid-cols-12 md:py-14">
        <Reveal className="md:col-span-5">
          <h1 className="font-serif text-[2.6rem] leading-[1.05] font-light md:text-5xl">
            Contact
          </h1>
          <p className="mt-5 max-w-md font-serif text-xl leading-relaxed font-light">
            Dacă simți că vrei să afli mai mult, putem începe de aici.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <p className="label-xs">Brîndușa Nicolescu</p>
              {contact.locations.map((l) => (
                <p key={l} className="mt-1">
                  {l}
                </p>
              ))}
            </div>
            <div>
              <a href={`mailto:${contact.email}`} className="quiet-link block">
                {contact.email}
              </a>
              {contact.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, "")}`}
                  className="quiet-link mt-1 block"
                >
                  {p}
                </a>
              ))}
            </div>
          </div>

          <ContinuousLine className="mt-8 h-5 w-full text-[var(--color-terracotta)]" />
        </Reveal>

        <Reveal delay={120} className="md:col-span-6 md:col-start-7">
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              window.location.href = mailto;
            }}
          >
            <Field
              label="Nume"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm((f) => ({ ...f, email: v }))}
            />
            <Field
              label="Subiect"
              value={form.subject}
              onChange={(v) => setForm((f) => ({ ...f, subject: v }))}
            />
            <div>
              <label className="label-xs" htmlFor="mesaj">
                Mesaj
              </label>
              <textarea
                id="mesaj"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-3 w-full border-0 border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
              />
            </div>
            <Button variant="link" type="submit" className="label-xs quiet-link h-auto p-0">
              Trimite mesajul →
            </Button>
            {sent && (
              <p className="text-muted-foreground">
                Se deschide aplicația de email. Dacă nu se întâmplă, scrie direct la{" "}
                {contact.email}.
              </p>
            )}
          </form>
        </Reveal>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  const id = label.toLowerCase();
  return (
    <div>
      <label className="label-xs" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 w-full border-0 border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
      />
    </div>
  );
}
