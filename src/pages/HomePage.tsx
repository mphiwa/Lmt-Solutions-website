import { Button } from "../components/Button";
import { Section } from "../components/Section";

const services = [
  {
    icon: "architecture",
    title: "Professional Branding",
    copy: "Logo design, brand identity, and marketing materials that help local businesses look consistent and credible.",
    tags: ["Logos", "Business Cards"],
  },
  {
    icon: "devices",
    title: "Modern Websites",
    copy: "Responsive, fast-loading websites structured to clearly explain your offer and support client enquiries.",
    tags: ["Responsive", "SEO Basics"],
  },
  {
    icon: "inventory_2",
    title: "Combined Packages",
    copy: "Practical launch bundles that connect visual identity, web presence, and day-to-day marketing material.",
    tags: ["Brand Identity", "Web Design"],
  },
];

const pricing = [
  {
    name: "Starter",
    price: "R1,500",
    summary: "A focused landing page for a simple online presence.",
    items: ["1 page layout", "Mobile responsive", "Basic SEO structure"],
  },
  {
    name: "Business",
    price: "R3,000",
    summary: "A multi-section site for businesses with more to explain.",
    items: ["Up to 5 pages", "Service showcases", "WhatsApp-ready CTA"],
    featured: true,
  },
  {
    name: "Advanced",
    price: "R5,000",
    summary: "A larger website foundation for a more complete digital presence.",
    items: ["Expanded structure", "Custom page layouts", "Launch support"],
  },
];

const process = [
  ["Discovery", "Understand your business, goals, audience, and immediate priorities."],
  ["Design", "Shape the visual direction and website structure around practical client actions."],
  ["Launch", "Build, test, refine, and prepare a production-ready public website."],
];

const faqs = [
  {
    question: "Can I start with only a logo or one-page website?",
    answer: "Yes. The first version can stay focused and grow later as the business needs more pages or assets.",
  },
  {
    question: "Will the first version include backend features?",
    answer: "No. This milestone is a public marketing website only, with simple links for contact actions.",
  },
  {
    question: "Can the design be refined after this build?",
    answer: "Yes. The first build follows the Stitch design closely, then refinements can happen in smaller slices.",
  },
];

export function HomePage() {
  return (
    <main className="pt-20">
      <Section className="pb-xl pt-12 md:pt-16">
        <div className="grid items-center gap-lg lg:grid-cols-2">
          <div className="space-y-md">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary-container/30 px-3 py-1 text-label-sm font-semibold text-secondary">
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                location_on
              </span>
              Polokwane's Creative Partner
            </div>
            <h1 className="text-display text-primary">
              Affordable Graphic Design & Website Solutions for{" "}
              <span className="text-secondary">Local Businesses</span>
            </h1>
            <p className="max-w-xl text-body-lg text-on-surface-variant">
              LMT Solutions helps growing businesses present themselves clearly with professional
              branding, practical design systems, and modern websites.
            </p>
            <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:flex-wrap">
              <Button href="/contact" className="px-8 py-4">
                Get a Quote
              </Button>
              <Button href="/contact" variant="secondary" className="px-8 py-4">
                <span className="material-symbols-outlined" aria-hidden="true">
                  chat
                </span>
                Chat on WhatsApp
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="hero-visual-grid tonal-layer aspect-[4/3] overflow-hidden rounded-3xl shadow-ambient">
              <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="flex justify-end">
                  <div className="rounded-2xl bg-white/85 px-4 py-3 text-sm font-bold text-primary shadow-ambient">
                    Design + Web
                  </div>
                </div>
                <div className="max-w-sm rounded-2xl border border-outline-variant/50 bg-white/90 p-5 shadow-ambient">
                  <p className="text-label-sm uppercase text-secondary">Creative systems</p>
                  <p className="mt-2 text-h2 text-primary">
                    Brand assets and websites built to work together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="services" className="bg-surface-container-low">
        <div className="mb-lg space-y-base text-center">
          <h2 className="text-h1 text-primary">Tailored Creative Services</h2>
          <p className="text-body-md text-on-surface-variant">
            Strategic solutions designed for clear, useful business communication.
          </p>
        </div>
        <div className="grid gap-md md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="tonal-layer group rounded-xl bg-white p-8 transition-colors hover:border-secondary"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary-container/5 text-primary-container transition-colors group-hover:bg-secondary-container">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {service.icon}
                </span>
              </div>
              <h3 className="mb-2 text-h2 text-primary">{service.title}</h3>
              <p className="mb-6 text-body-md text-on-surface-variant">{service.copy}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary-container/20 px-3 py-1 text-xs font-semibold text-primary-container"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="work">
        <div className="grid gap-lg lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mb-3 text-label-sm uppercase text-secondary">Our Recent Work</p>
            <h2 className="text-h1 text-primary">Practical visuals for real business needs.</h2>
          </div>
          <p className="text-body-lg text-on-surface-variant">
            Future work pages can show confirmed projects and approved case studies. This first
            slice keeps the homepage honest while preserving the Stitch portfolio rhythm.
          </p>
        </div>
        <div className="mt-lg grid gap-md md:grid-cols-2">
          {["Brand identity systems", "Website interface concepts"].map((title) => (
            <article key={title} className="tonal-layer overflow-hidden rounded-xl bg-white">
              <div className="hero-visual-grid aspect-[16/10]" />
              <div className="p-md">
                <p className="text-xs font-bold uppercase tracking-normal text-secondary">Preview</p>
                <h3 className="mt-2 text-h2 text-primary">{title}</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  Replace this with approved project content in the dedicated work slice.
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="pricing" className="bg-primary-container text-white">
        <div className="mb-lg flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-label-sm uppercase text-secondary-container">Pricing</p>
            <h2 className="text-h1 text-white">Simple, Transparent Pricing</h2>
          </div>
          <Button href="/pricing" variant="secondary" className="border-white text-white hover:bg-white/10">
            View Packages
          </Button>
        </div>
        <div className="grid gap-md md:grid-cols-3">
          {pricing.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-xl p-md ${
                plan.featured
                  ? "bg-white text-primary shadow-ambient"
                  : "border border-white/15 bg-white/5 text-white"
              }`}
            >
              {plan.featured ? (
                <span className="mb-4 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase text-white">
                  Best Value
                </span>
              ) : null}
              <h3 className="text-h2">{plan.name}</h3>
              <p className="mt-3 text-h1">{plan.price}</p>
              <p className={`mt-3 text-body-md ${plan.featured ? "text-on-surface-variant" : "text-white/75"}`}>
                {plan.summary}
              </p>
              <ul className="mt-6 space-y-3 text-body-md">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary-container" aria-hidden="true">
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="process">
        <div className="mb-lg text-center">
          <h2 className="text-h1 text-primary">How We Work</h2>
        </div>
        <div className="grid gap-md md:grid-cols-3">
          {process.map(([title, copy], index) => (
            <article key={title} className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-secondary-container text-lg font-bold text-secondary">
                {index + 1}
              </div>
              <h3 className="text-h2 text-primary">{title}</h3>
              <p className="mt-3 text-body-md text-on-surface-variant">{copy}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="faq" className="bg-surface-container-low">
        <h2 className="mb-lg text-center text-h1 text-primary">Common Questions</h2>
        <div className="mx-auto grid max-w-3xl gap-sm">
          {faqs.map((faq) => (
            <details key={faq.question} className="tonal-layer rounded-xl bg-white p-md">
              <summary className="cursor-pointer text-label-sm text-primary">{faq.question}</summary>
              <p className="mt-3 text-body-md text-on-surface-variant">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="tonal-layer rounded-3xl bg-gradient-to-br from-white via-surface-container-low to-secondary-container/30 p-lg text-center">
          <h2 className="mx-auto max-w-2xl text-display text-primary">
            Ready to grow your local business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-on-surface-variant">
            Start with a clear website foundation and visual identity that can grow one slice at a time.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" className="px-8 py-4">
              Start a Project
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
