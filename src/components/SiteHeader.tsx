import logoUrl from "../assets/logo no background.png";
import { Button } from "./Button";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

type SiteHeaderProps = {
  currentPath: string;
};

export function SiteHeader({ currentPath }: SiteHeaderProps) {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200/60 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-6 py-3">
        <a className="flex min-w-0 items-center gap-3" href="/" aria-label="LMT Solutions home">
          <img src={logoUrl} alt="" className="-my-2 h-14 w-14 shrink-0 rounded-full object-contain" />
          <span className="truncate text-lg font-extrabold tracking-normal text-slate-900">
            LMT Solutions
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={currentPath === item.href ? "page" : undefined}
              className={`text-sm font-semibold tracking-normal transition-colors ${
                currentPath === item.href ? "text-secondary" : "text-slate-600 hover:text-secondary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button href="/contact" className="hidden rounded-full px-5 py-2 sm:inline-flex">
          Get a Quote
        </Button>
      </div>
    </header>
  );
}
