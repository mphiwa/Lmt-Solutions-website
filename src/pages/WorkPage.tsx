import { Button } from "../components/Button";
import { Section } from "../components/Section";
import bcr8tiveEventBanner from "../assets/portfolio/graphic-design/bcr8tive-studio-event-banner.png";
import hairhubCompanySeal from "../assets/portfolio/graphic-design/hairhub-company-seal-logo.png";
import hansaFlexInvoice from "../assets/portfolio/graphic-design/hansa-flex-invoice-design.png";
import harryHubCarWash from "../assets/portfolio/graphic-design/harry-hub-car-wash-price-list.png";
import marryKotaMenu from "../assets/portfolio/graphic-design/marrys-kota-menu-design.jpg";
import occreamedCompanyProfile from "../assets/portfolio/graphic-design/occreamed-company-profile.png";
import occreamedConsultingQuote from "../assets/portfolio/graphic-design/occreamed-consulting-room-quote.png";
import occreamedReviewPoster from "../assets/portfolio/graphic-design/occreamed-google-review-qr-poster.png";
import hairhubDesktop from "../assets/portfolio/web/hairhub/desktop-preview.png";
import hairhubMobile from "../assets/portfolio/web/hairhub/mobile-preview.jpeg";
import ilfaDesktop from "../assets/portfolio/web/ilfa/desktop-preview.png";
import ilfaMobile from "../assets/portfolio/web/ilfa/mobile-preview.jpeg";

const webProjects = [
  {
    name: "Indermark Football League Association",
    category: "Nonprofit sports website",
    liveUrl: "https://ifa-foundation-shell.vercel.app/",
    description:
      "Designed and built a website for a nonprofit football league association to showcase its mission, programs, league information, player development work, news, and contact/donation pathways.",
    desktopImage: ilfaDesktop,
    mobileImage: ilfaMobile,
    desktopAlt: "Desktop preview of the Indermark Football League Association website",
    mobileAlt: "Mobile preview of the Indermark Football League Association website",
  },
  {
    name: "HairHub",
    category: "Marketplace MVP",
    liveUrl: "https://www.hairhub.co.za/",
    description:
      "Designed and built a booking marketplace MVP that helps customers discover and book hair professionals in their area, with provider discovery, service browsing, booking flow, and production deployment.",
    desktopImage: hairhubDesktop,
    mobileImage: hairhubMobile,
    desktopAlt: "Desktop preview of the HairHub booking marketplace website",
    mobileAlt: "Mobile preview of the HairHub booking marketplace website",
  },
];

const graphicDesignProjects = [
  {
    title: "Harry Hub & Co. - Car Wash Price List Design",
    category: "Price List Design / Marketing Design",
    description:
      "Designed a modern branded price list for Harry Hub & Co. to present car wash services clearly and improve customer-facing business presentation.",
    role: "Graphic Designer",
    skills: ["Price List Design", "Service Menu Design", "Branding", "Marketing Design"],
    deliverables: [
      "Car wash price list",
      "Branded service pricing layout",
      "Promotional business graphic",
    ],
    image: harryHubCarWash,
    alt: "Harry Hub and Co. branded car wash price list design",
  },
  {
    title: "Occreamed Medical Practice - Consulting Room Quote Design",
    category: "Document Design / Business Communication",
    description:
      "Designed a branded quote document for Occreamed Medical Practice to support professional communication around consulting room-related business needs.",
    role: "Graphic Designer",
    skills: ["Document Design", "Business Branding", "Layout Design", "Professional Communication"],
    deliverables: [
      "Branded quote document",
      "Structured pricing layout",
      "Professional client-facing design",
    ],
    image: occreamedConsultingQuote,
    alt: "Occreamed Medical Practice branded consulting room quote design",
  },
  {
    title: "Occreamed Medical Practice - Company Profile Design",
    category: "Company Profile Design / Healthcare Design",
    description:
      "Designed a professional company profile for Occreamed Medical Practice to present its services, business information, and brand in a clear, credible, and visually structured format.",
    role: "Graphic Designer",
    skills: ["Branding", "Layout Design", "Editorial Design", "Healthcare Design", "Business Communication"],
    deliverables: [
      "Company profile booklet",
      "Branded page layouts",
      "Service presentation design",
    ],
    image: occreamedCompanyProfile,
    alt: "Occreamed Medical Practice company profile design",
  },
  {
    title: "Occreamed Medical Practice - Google Review QR Poster",
    category: "Poster Design / QR Marketing",
    description:
      "Designed a branded review poster for Occreamed Medical Practice to help encourage patient feedback and improve online trust through Google reviews.",
    role: "Graphic Designer",
    skills: ["Marketing Design", "Poster Design", "QR Integration", "Brand Communication"],
    deliverables: ["Google review poster", "QR code layout", "Branded promotional graphic"],
    image: occreamedReviewPoster,
    alt: "Occreamed Medical Practice Google review QR poster design",
  },
  {
    title: "HairHub - Company Seal Logo Design",
    category: "Logo Design / Brand Identity",
    description:
      "Designed a clean company seal-style logo for HairHub to support formal brand presentation and business identity.",
    role: "Graphic Designer",
    skills: ["Logo Design", "Brand Identity", "Business Branding", "Visual Identity"],
    deliverables: [
      "Company seal-style logo",
      "Brand identity asset",
      "Formal business logo graphic",
    ],
    image: hairhubCompanySeal,
    alt: "HairHub company seal-style logo design",
  },
  {
    title: "Hansa Flex - Invoice Design",
    category: "Invoice Design / Business Document Design",
    description:
      "Designed a structured invoice layout to present customer details, item pricing, totals, and payment status in a clear professional format.",
    role: "Graphic Designer",
    skills: [
      "Invoice Design",
      "Business Document Design",
      "Layout Design",
      "Professional Communication",
    ],
    deliverables: [
      "Invoice layout",
      "Structured pricing table",
      "Payment-status document design",
    ],
    image: hansaFlexInvoice,
    alt: "Privacy-safe blurred preview of the Hansa Flex invoice design",
    isPrivatePreview: true,
  },
  {
    title: "Bcr8tive Studio - Event Banner Design",
    category: "Event Banner Design / Marketing Design",
    description:
      "Designed a bold portrait event banner for Bcr8tive Studio to promote a Shrubs Gin and Tonic event at Clifton 2.",
    role: "Graphic Designer",
    skills: [
      "Event Banner Design",
      "Marketing Design",
      "Promotional Design",
      "Visual Communication",
    ],
    deliverables: [
      "Portrait event banner",
      "Promotional event graphic",
      "Social/event marketing visual",
    ],
    image: bcr8tiveEventBanner,
    alt: "Bcr8tive Studio portrait event banner design",
  },
  {
    title: "Marry's Kota & Chips - Menu Design",
    category: "Menu Design / Food Business Branding",
    description:
      "Designed a bold food menu for a local kota business to present pricing, kota options, chips, and extras in a clear customer-friendly layout.",
    role: "Graphic Designer",
    skills: ["Menu Design", "Food Business Branding", "Price List Design", "Layout Design"],
    deliverables: [
      "Food menu design",
      "Kota pricing layout",
      "Customer-facing menu graphic",
    ],
    image: marryKotaMenu,
    alt: "Marry's Kota and Chips menu design",
  },
];

const testimonials = [
  {
    quote:
      "Working with LMT Solutions was a pleasure. Their creativity and professionalism exceeded our expectations.",
    author: "Bcr8tive Studio",
  },
  {
    quote:
      "The menu design made our kota options clear, bold, and easy for customers to read. We were happy with the final design.",
    author: "Marry's Kota & Chips",
  },
  {
    quote:
      "LMT Solutions helped bring the HairHub marketplace vision to life with a clean, professional website experience that makes it easier for customers to discover and book hair professionals.",
    author: "HairHub Team",
  },
  {
    quote:
      "LMT Solutions delivered professional branded materials that helped present our medical practice clearly and professionally.",
    author: "Occreamed Medical Practice",
  },
  {
    quote:
      "The design work was clean, bold, and matched the business perfectly. We were happy with the final result.",
    author: "Harry Hub & Co.",
  },
];

export function WorkPage() {
  return (
    <main className="pt-20">
      <Section className="pb-lg pt-12 md:pt-16">
        <div className="max-w-3xl">
          <span className="mb-4 block text-label-sm uppercase text-secondary">Our Portfolio</span>
          <h1 className="text-display text-primary">
            Creative Excellence <br className="hidden sm:block" />
            Executed Locally.
          </h1>
          <p className="mt-6 text-body-lg text-on-surface-variant">
            Explore selected website and graphic design work created for businesses and
            organizations that needed clear, practical digital presentation.
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="mb-lg text-h1 text-primary">Website Projects</h2>
        <div className="grid gap-lg">
          {webProjects.map((project) => (
            <article
              key={project.name}
              className="grid overflow-hidden rounded-xl bg-white shadow-sm tonal-layer lg:grid-cols-[1.08fr_0.92fr]"
            >
              <div className="bg-surface-container-low p-base sm:p-md">
                <div className="rounded-xl bg-white p-3 shadow-ambient tonal-layer">
                  <img
                    src={project.desktopImage}
                    alt={project.desktopAlt}
                    className="h-auto w-full rounded-lg object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between gap-md p-md lg:p-lg">
                <div>
                  <span className="rounded-full bg-secondary-container/30 px-3 py-1 text-label-sm text-secondary">
                    {project.category}
                  </span>
                  <h3 className="mt-4 text-h1 text-primary">{project.name}</h3>
                  <p className="mt-4 text-body-md text-on-surface-variant">{project.description}</p>
                </div>
                <div className="grid gap-md sm:grid-cols-[0.45fr_1fr] sm:items-end">
                  <div className="max-w-[180px] rounded-2xl bg-primary-container p-2 shadow-ambient">
                    <img
                      src={project.mobileImage}
                      alt={project.mobileAlt}
                      className="h-auto w-full rounded-xl object-contain"
                    />
                  </div>
                  <Button
                    href={project.liveUrl}
                    className="w-full sm:w-fit"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Live Website
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      open_in_new
                    </span>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-container-low">
        <div className="mb-lg flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-label-sm uppercase text-secondary">Graphic Design</p>
            <h2 className="text-h1 text-primary">Brand and business design work</h2>
          </div>
          <p className="max-w-2xl text-body-md text-on-surface-variant">
            Practical graphics, documents, and promotional layouts for customer-facing business
            communication.
          </p>
        </div>
        <div className="grid gap-md md:grid-cols-2">
          {graphicDesignProjects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-xl bg-white tonal-layer">
              <div className="relative overflow-hidden bg-surface-container p-sm">
                <img
                  src={project.image}
                  alt={project.alt}
                  className={`mx-auto max-h-[520px] w-full rounded-lg object-contain ${
                    project.isPrivatePreview ? "scale-105 blur-lg" : ""
                  }`}
                />
                {project.isPrivatePreview ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary-container/30 p-md">
                    <span className="rounded-full bg-white/95 px-4 py-2 text-label-sm text-primary shadow-ambient">
                      Sensitive details blurred for privacy
                    </span>
                  </div>
                ) : null}
              </div>
              <div className="space-y-sm p-md">
                <div>
                  <p className="text-label-sm uppercase text-secondary">{project.category}</p>
                  <h3 className="mt-2 text-h2 text-primary">{project.title}</h3>
                  <p className="mt-2 text-label-sm text-on-surface-variant">{project.role}</p>
                </div>
                <p className="text-body-md text-on-surface-variant">{project.description}</p>
                <div>
                  <p className="mb-2 text-label-sm text-primary">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-secondary-container/20 px-3 py-1 text-xs font-semibold text-primary-container"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-label-sm text-primary">Deliverables</p>
                  <ul className="space-y-2 text-sm text-on-surface-variant">
                    {project.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex gap-2">
                        <span className="material-symbols-outlined text-sm text-secondary" aria-hidden="true">
                          check_circle
                        </span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mb-lg text-center">
          <p className="mb-3 text-label-sm uppercase text-secondary">Testimonials</p>
          <h2 className="text-h1 text-primary">What clients said</h2>
        </div>
        <div className="grid gap-md md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.author} className="rounded-xl bg-white p-md tonal-layer">
              <blockquote className="text-body-md text-on-surface-variant">
                "{testimonial.quote}"
              </blockquote>
              <figcaption className="mt-4 text-label-sm text-primary">{testimonial.author}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="text-center">
          <h2 className="text-h1 text-primary">Ready to start your project?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-on-surface-variant">
            Share the kind of design or website support you need, and LMT Solutions can help shape
            a practical first step.
          </p>
          <Button href="/contact" className="mt-8">
            Start a Project
          </Button>
        </div>
      </Section>
    </main>
  );
}
