import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FounderSection } from "@/components/FounderSection";

const FounderPage = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 px-4 sm:px-6 lg:px-10 xl:px-12 pt-28 pb-16">
        <FounderSection />
      </main>

      <Footer />
    </div>
  );
};

export default FounderPage;

