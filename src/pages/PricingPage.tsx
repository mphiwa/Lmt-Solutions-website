import { Button } from "../components/Button";
import { Section } from "../components/Section";

const webPackages = [
  {
    name: "Starter Website Package",
    price: "R1,500",
    cadence: "once-off",
    copy: "A focused starter package for a clear small business web presence.",
    features: ["3-page website", "No contact form", "Google Business Profile setup included"],
  },
  {
    name: "Business Website Package",
    price: "R3,000",
    cadence: "once-off",
    copy: "A practical website package for businesses that need more pages and enquiry support.",
    features: [
      "Up to 5 pages",
      "Contact form included",
      "Email connection included",
      "WhatsApp integration included",
    ],
    featured: true,
  },
  {
    name: "Advanced Website Package",
    price: "R5,000",
    cadence: "once-off",
    copy: "A more advanced website build with more customization based on business needs.",
    features: [
      "More advanced website build",
      "More customization",
      "Additional functionality depending on business needs",
    ],
  },
  {
    name: "Custom Website Projects",
    price: "Custom quote",
    cadence: "scoped project",
    copy: "For larger or more advanced website requirements.",
    features: ["Custom requirements", "Advanced project scope", "Quoted after discussion"],
  },
];

const designServices = [
  ["Logo Design", "R150", "A focused logo design for a clear business identity."],
  ["Logo & Menu Combo", "R250", "A combined logo and menu design package."],
  ["Branding Packages", "Starting at R350", "Branding support for a more complete visual presence."],
  ["Menu Design", "R150", "Customer-facing menu design for food and service businesses."],
  ["Signage Design", "Starting at R500", "Signage artwork prepared for business presentation."],
  ["Social Media Graphics", "Starting at R100", "Marketing graphics for social media use."],
  ["Print Materials", "Prices vary", "Business print materials scoped by format and complexity."],
];

export function PricingPage() {
  return (
    <main className="pt-20">
      <Section className="pb-lg pt-12 text-center md:pt-16">
        <span className="mb-4 inline-block rounded-full bg-secondary-container/20 px-3 py-1 text-label-sm text-on-secondary-container">
          Transparent Pricing
        </span>
        <h1 className="mx-auto max-w-2xl text-display text-primary">Simple Packages for Local Growth</h1>
        <p className="mx-auto mt-4 max-w-2xl text-body-lg text-on-surface-variant">
          Clear starting points for practical website and design work. Prices are starting rates and
          may vary based on project complexity and specific requirements.
        </p>
      </Section>

      <Section>
        <div className="grid items-stretch gap-gutter md:grid-cols-2 xl:grid-cols-4">
          {webPackages.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-xl bg-white p-md ${
                plan.featured ? "border-2 border-secondary shadow-ambient md:scale-105" : "tonal-layer"
              }`}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-4 py-1 text-label-sm font-bold text-white">
                  Best Value
                </span>
              ) : null}
              <div className="mb-lg">
                <h2 className="text-h2 text-primary">{plan.name}</h2>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-h1 text-primary">{plan.price}</span>
                  <span className="text-label-sm text-outline">{plan.cadence}</span>
                </div>
                <p className="mt-4 text-body-md text-on-surface-variant">{plan.copy}</p>
              </div>
              <ul className="mb-lg flex-grow space-y-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-body-md">
                    <span className="material-symbols-outlined text-sm text-secondary" aria-hidden="true">
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant={plan.featured ? "primary" : "secondary"} className="w-full">
                Discuss Package
              </Button>
            </article>
          ))}
        </div>
        <div className="mt-lg rounded-2xl bg-secondary-container/20 p-md text-center tonal-layer">
          <h2 className="text-h2 text-primary">Free concept preview on request</h2>
          <p className="mx-auto mt-3 max-w-3xl text-body-md text-on-surface-variant">
            On request, LMT Solutions can provide one free sample homepage or website concept
            preview before commitment.
          </p>
        </div>
      </Section>

      <Section className="bg-surface-container-low">
        <div className="mb-lg">
          <h2 className="text-h1 text-primary">Design Services</h2>
          <p className="mt-3 max-w-2xl text-body-md text-on-surface-variant">
            Standalone design work can be scoped separately when a full website package is not needed.
          </p>
        </div>
        <div className="grid gap-md md:grid-cols-2">
          {designServices.map(([name, price, copy]) => (
            <article key={name} className="tonal-layer rounded-xl bg-white p-md">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-h2 text-primary">{name}</h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">{copy}</p>
                </div>
                <span className="shrink-0 rounded-full bg-secondary-container/30 px-3 py-1 text-label-sm text-secondary">
                  {price}
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-lg rounded-xl bg-white p-md text-body-md text-on-surface-variant tonal-layer">
          Prices are starting rates and may vary based on project complexity and specific
          requirements.
        </p>
      </Section>
    </main>
  );
}
