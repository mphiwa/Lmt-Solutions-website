import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { HomePage } from "./pages/HomePage";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <SiteHeader />
      <HomePage />
      <SiteFooter />
    </div>
  );
}
