import logoUrl from "../assets/logo no background.png";

const footerLinks = [
  { label: "WhatsApp", href: "https://wa.me/27794365752" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61569039964862" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant/50 bg-white px-6 py-8">
      <div className="mx-auto flex max-w-container flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <a className="flex items-center gap-3" href="/" aria-label="LMT Solutions home">
          <img src={logoUrl} alt="" className="h-12 w-12 rounded-full object-contain" />
          <span className="text-sm font-extrabold text-primary">LMT Solutions</span>
        </a>

        <div className="flex flex-wrap gap-5 text-xs font-semibold text-slate-500">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
