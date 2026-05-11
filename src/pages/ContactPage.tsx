import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "../components/Button";
import { Section } from "../components/Section";

const phoneNumber = "+27 79 436 5752";
const whatsappUrl = "https://wa.me/27794365752";
const emailAddress = "Lehlogonolotsidiso@gmail.com";

const contactLinks = [
  {
    icon: "chat",
    label: "WhatsApp Us",
    value: phoneNumber,
    href: whatsappUrl,
    highlighted: true,
  },
  {
    icon: "call",
    label: "Call Our Office",
    value: phoneNumber,
    href: "tel:+27794365752",
  },
  {
    icon: "mail",
    label: "Send an Email",
    value: emailAddress,
    href: `mailto:${emailAddress}`,
  },
];

const initialForm = {
  from_name: "",
  reply_to: "",
  phone: "",
  service_type: "Web Development",
  message: "",
};

type FormState = typeof initialForm;

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const isSending = status === "sending";

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) {
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setStatusMessage(
        "The contact form is not configured yet. Please use WhatsApp, phone, or email to contact LMT Solutions.",
      );
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      await emailjs.send(serviceId, templateId, form, { publicKey });
      setStatus("success");
      setStatusMessage("Thanks. Your message has been sent successfully.");
      setForm(initialForm);
    } catch {
      setStatus("error");
      setStatusMessage(
        "Something went wrong while sending your message. Please try again or use WhatsApp, phone, or email.",
      );
    }
  };

  return (
    <main className="pt-20">
      <Section className="pb-lg pt-12 text-center md:pt-16">
        <h1 className="mx-auto max-w-3xl text-display text-primary">Let's Build Your Digital Future</h1>
        <p className="mx-auto mt-4 max-w-3xl text-body-lg text-on-surface-variant">
          LMT Solutions operates remotely and works with clients online, while being based in
          Polokwane Central for local business reference.
        </p>
      </Section>

      <Section>
        <div className="grid gap-md lg:grid-cols-12">
          <div className="flex flex-col gap-md lg:col-span-5">
            <div className="rounded-xl bg-white p-md shadow-sm tonal-layer">
              <h2 className="mb-md text-h2 text-primary">Direct Access</h2>
              <div className="flex flex-col gap-sm">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    className={`group flex items-center justify-between rounded-lg border p-sm transition-all ${
                      link.highlighted
                        ? "border-secondary-container bg-secondary-container/20 hover:bg-secondary-container"
                        : "border-outline-variant/30 bg-surface-container hover:bg-surface-container-high"
                    }`}
                    href={link.href}
                  >
                    <div className="flex min-w-0 items-center gap-sm">
                      <div className={`rounded-lg p-2 ${link.highlighted ? "bg-secondary text-white" : "bg-primary text-white"}`}>
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {link.icon}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className={`text-label-sm ${link.highlighted ? "text-secondary" : "text-on-surface-variant"}`}>
                          {link.label}
                        </p>
                        <p className="truncate text-body-md font-bold text-primary">{link.value}</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-outline transition-transform group-hover:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white p-md shadow-sm tonal-layer">
              <div className="flex items-center gap-sm">
                <div className="rounded-lg bg-secondary-container p-2 text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    schedule
                  </span>
                </div>
                <div>
                  <h2 className="text-h2 text-primary">Operating Hours</h2>
                  <p className="text-body-md text-on-surface-variant">Monday to Sunday</p>
                </div>
              </div>
              <p className="mt-sm rounded-lg bg-surface-container-low px-4 py-3 text-body-md font-bold text-primary">
                8:00 AM - 8:00 PM
              </p>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-xl bg-primary-container p-md text-white">
              <div className="relative z-10">
                <span className="mb-sm inline-block rounded-full bg-secondary-container/20 px-3 py-1 text-label-sm text-secondary-container">
                  Project Starter
                </span>
                <h2 className="text-h1 text-white">Request a Homepage Concept Discussion</h2>
                <p className="mt-4 text-body-md text-white/75">
                  Share your business goals and the first website slice can be scoped around the
                  highest-value content.
                </p>
              </div>
              <Button href={`mailto:${emailAddress}`} className="relative z-10 mt-lg w-full bg-secondary text-white hover:bg-secondary">
                Start by Email
                <span className="material-symbols-outlined" aria-hidden="true">
                  auto_awesome
                </span>
              </Button>
              <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-secondary/10 blur-3xl" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-xl bg-white p-lg shadow-sm tonal-layer">
              <div className="mb-lg">
                <h2 className="text-h2 text-primary">Send a Message</h2>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  Tell us about your project and LMT Solutions will reply through the contact
                  details you provide.
                </p>
              </div>
              <form className="space-y-md" onSubmit={handleSubmit}>
                <div className="grid gap-md md:grid-cols-2">
                  <label className="flex flex-col gap-xs text-label-sm text-on-surface">
                    Full Name
                    <input
                      className="rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 text-body-md outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/40 disabled:opacity-60"
                      placeholder="Your name"
                      type="text"
                      value={form.from_name}
                      onChange={(event) => updateField("from_name", event.target.value)}
                      disabled={isSending}
                      required
                    />
                  </label>
                  <label className="flex flex-col gap-xs text-label-sm text-on-surface">
                    Email Address
                    <input
                      className="rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 text-body-md outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/40 disabled:opacity-60"
                      placeholder="you@example.com"
                      type="email"
                      value={form.reply_to}
                      onChange={(event) => updateField("reply_to", event.target.value)}
                      disabled={isSending}
                      required
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-xs text-label-sm text-on-surface">
                  Phone Number
                  <input
                    className="rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 text-body-md outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/40 disabled:opacity-60"
                    placeholder="+27 ..."
                    type="tel"
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    disabled={isSending}
                  />
                </label>
                <label className="flex flex-col gap-xs text-label-sm text-on-surface">
                  Service Interested In
                  <select
                    className="rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 text-body-md outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/40 disabled:opacity-60"
                    value={form.service_type}
                    onChange={(event) => updateField("service_type", event.target.value)}
                    disabled={isSending}
                  >
                    <option>Web Development</option>
                    <option>Branding & Graphic Design</option>
                    <option>Website Design</option>
                    <option>Custom Creative Project</option>
                  </select>
                </label>
                <label className="flex flex-col gap-xs text-label-sm text-on-surface">
                  Your Message
                  <textarea
                    className="min-h-36 resize-none rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 text-body-md outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/40 disabled:opacity-60"
                    placeholder="Tell us about your goals..."
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    disabled={isSending}
                    required
                  />
                </label>
                <button
                  className="w-full rounded-xl bg-primary px-6 py-4 font-bold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-70"
                  type="submit"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Send Inquiry"}
                </button>
                {statusMessage ? (
                  <p
                    className={`rounded-lg px-4 py-3 text-sm ${
                      status === "success"
                        ? "bg-secondary-container/40 text-secondary"
                        : "bg-red-50 text-red-700"
                    }`}
                    role="status"
                  >
                    {statusMessage}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-container-low">
        <div className="grid gap-lg lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-h1 text-primary">Remote-first, locally based</h2>
            <p className="mt-4 text-body-lg text-on-surface-variant">
              LMT Solutions operates remotely and works with clients online, while being based in
              Polokwane Central for local business reference.
            </p>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-white p-md shadow-ambient tonal-layer">
            <div className="absolute inset-0 opacity-70 hero-visual-grid" />
            <div className="relative flex h-full min-h-[288px] flex-col justify-between rounded-2xl border border-outline-variant/40 bg-white/85 p-md backdrop-blur-sm">
              <div className="flex items-start justify-between gap-md">
                <div>
                  <p className="text-label-sm uppercase text-secondary">Location Reference</p>
                  <h3 className="mt-2 text-h1 text-primary">Polokwane Central</h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-white shadow-ambient">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    location_on
                  </span>
                </div>
              </div>
              <div className="relative my-md h-24 rounded-xl bg-surface-container-low tonal-layer">
                <div className="absolute left-8 top-1/2 h-1 w-[70%] -translate-y-1/2 rounded-full bg-secondary-container" />
                <div className="absolute left-8 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-secondary" />
                <div className="absolute right-10 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border-4 border-secondary bg-white" />
              </div>
              <div className="grid gap-sm sm:grid-cols-2">
                <div className="rounded-xl bg-surface-container-low p-sm">
                  <p className="text-label-sm text-primary">Work model</p>
                  <p className="mt-1 text-sm text-on-surface-variant">Remote client collaboration</p>
                </div>
                <div className="rounded-xl bg-surface-container-low p-sm">
                  <p className="text-label-sm text-primary">Hours</p>
                  <p className="mt-1 text-sm text-on-surface-variant">Mon-Sun, 8:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
