import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { navItems } from "@/assets/data/navItems";
import HeroSection from "@/components/Hero";

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header navItems={navItems} />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
