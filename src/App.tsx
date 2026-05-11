import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { PricingPage } from "./pages/PricingPage";
import { ServicesPage } from "./pages/ServicesPage";
import { WorkPage } from "./pages/WorkPage";

const pages = {
  "/": HomePage,
  "/services": ServicesPage,
  "/work": WorkPage,
  "/pricing": PricingPage,
  "/contact": ContactPage,
};

export default function App() {
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  const Page = pages[pathname as keyof typeof pages] ?? HomePage;

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <SiteHeader currentPath={pathname} />
      <Page />
      <SiteFooter />
    </div>
  );
}
