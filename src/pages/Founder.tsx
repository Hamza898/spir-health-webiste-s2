import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HowItWorks } from "@/components/HowItWorks";
import { FounderSection } from "@/components/FounderSection";

const FounderPage = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 pt-28 pb-16">
        <HowItWorks />
        <div className="px-4 sm:px-6 lg:px-10 xl:px-12">
          <FounderSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FounderPage;

