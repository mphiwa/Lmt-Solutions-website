import { Button } from "../components/Button";
import { Section } from "../components/Section";

const designServices = [
  ["palette", "Logo Design", "Startup-friendly visual marks and supporting logo formats."],
  ["menu_book", "Menus & Stationery", "Layouts for restaurants, clinics, and service businesses."],
  ["signpost", "Signage & Print", "Outdoor, storefront, and print-ready promotional design."],
  ["share", "Social Media Kits", "Reusable assets for consistent day-to-day posting."],
];

const websitePackages = [
  {
    icon: "rocket_launch",
    name: "Starter",
    label: "One-Pager",
    copy: "A focused single-page presence for new businesses.",
    items: ["Responsive layout", "Clear service summary", "Contact links", "Basic SEO structure"],
  },
  {
    icon: "business",
    name: "Business",
    label: "Multi-Page",
    copy: "A broader site structure for businesses with several offers.",
    items: ["Up to 5 pages", "Service showcases", "Local search structure", "WhatsApp-ready CTA"],
    featured: true,
  },
  {
    icon: "web",
    name: "Advanced",
    label: "Expanded",
    copy: "A larger site foundation for a more complete digital presence.",
    items: ["Expanded page set", "Custom sections", "Launch checklist", "Performance-focused build"],
  },
];

export function ServicesPage() {
  return (
    <main className="pt-20">
      <Section className="pb-lg pt-12 text-center md:pt-16">
        <span className="mb-4 inline-block rounded-full bg-secondary-container/30 px-4 py-1.5 text-label-sm uppercase text-secondary">
          Our Expertise
        </span>
        <h1 className="mx-auto max-w-3xl text-display text-primary">
          Creative Solutions for Modern Businesses.
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-body-lg text-on-surface-variant">
          LMT Solutions bridges practical design and modern web development for businesses that
          need to look professional and explain their offer clearly.
        </p>
      </Section>

      <Section>
        <div className="grid items-center gap-lg lg:grid-cols-2">
          <div>
            <h2 className="text-h1 text-primary">Branding & Graphic Design</h2>
            <p className="mt-4 text-body-md text-on-surface-variant">
              Your visual identity is often the first conversation a customer has with your
              business. We shape practical assets that can work across print, social, and web.
            </p>
            <div className="mt-lg grid gap-md sm:grid-cols-2">
              {designServices.map(([icon, title, copy]) => (
                <article key={title} className="tonal-layer rounded-xl bg-white p-sm">
                  <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                    {icon}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-primary">{title}</h3>
                  <p className="mt-1 text-label-sm text-on-surface-variant">{copy}</p>
                </article>
              ))}
            </div>
            <Button href="/contact" className="mt-lg">
              Request Branding Quote
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                arrow_forward
              </span>
            </Button>
          </div>
          <div className="hero-visual-grid tonal-layer aspect-square rounded-3xl p-6 shadow-ambient">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-white/75 p-6">
              <p className="text-label-sm uppercase text-secondary">Brand systems</p>
              <div>
                <p className="text-h1 text-primary">Logo, layout, color, type.</p>
                <p className="mt-3 text-body-md text-on-surface-variant">
                  A flexible visual foundation for business materials and website interfaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-container-low">
        <div className="mb-lg text-center">
          <h2 className="text-h1 text-primary">Website Design</h2>
          <p className="mx-auto mt-3 max-w-2xl text-body-md text-on-surface-variant">
            Website packages focus on clear structure, mobile usability, and production-ready frontend code.
          </p>
        </div>
        <div className="grid gap-md md:grid-cols-3">
          {websitePackages.map((item) => (
            <article
              key={item.name}
              className={`relative rounded-xl bg-white p-lg ${
                item.featured ? "border-2 border-secondary-container shadow-ambient md:scale-105" : "tonal-layer"
              }`}
            >
              {item.featured ? (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase text-white">
                  Most Popular
                </span>
              ) : null}
              <div className="mb-sm flex items-start justify-between gap-4">
                <span className="material-symbols-outlined rounded-lg bg-secondary-container/50 p-2 text-secondary" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="rounded bg-surface-container px-2 py-1 text-[10px] font-bold uppercase text-on-surface-variant">
                  {item.label}
                </span>
              </div>
              <h3 className="text-h2 text-primary">{item.name}</h3>
              <p className="mt-2 text-label-sm text-on-surface-variant">{item.copy}</p>
              <ul className="mt-md space-y-3 text-body-md text-on-surface">
                {item.items.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-secondary" aria-hidden="true">
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="overflow-hidden rounded-3xl bg-primary-container p-lg text-white">
          <div className="grid gap-lg lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-label-sm uppercase text-secondary-container">Combined Packages</p>
              <h2 className="mt-4 text-display text-white">Full Business Presence</h2>
              <p className="mt-4 max-w-2xl text-body-lg text-white/75">
                Combine brand identity, marketing assets, and a website into one coordinated launch.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-md">
              <p className="text-h2">Useful when you need everything to feel connected.</p>
              <Button href="/contact" variant="secondary" className="mt-6 border-white text-white hover:bg-white/10">
                Discuss a Package
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
