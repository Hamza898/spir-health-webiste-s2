import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ExperienceEliteTraining } from "@/components/ExperienceEliteTraining";
import { AppShowcase } from "@/components/AppShowcase";
import { HowItWorks } from "@/components/HowItWorks";
import { IntegrationsStrip } from "@/components/IntegrationsStrip";
import { BodyClockTeaser } from "@/components/BodyClockTeaser";
import { GamificationShowcase } from "@/components/GamificationShowcase";
import { HighPerformerOptimized } from "@/components/HighPerformerOptimized";
import { ScienceSection } from "@/components/ScienceSection";
import { ExperienceElitePt2 } from "@/components/ExperienceElitePt2";
import { FounderSection } from "@/components/FounderSection";
import { Community } from "@/components/Community";
import { Footer } from "@/components/Footer";
import { FloatingQuizButton } from "@/components/quiz/FloatingQuizButton";
import Timer from "@/components/Timer";

const Index = () => {
  return (
    <div className="relative min-h-screen lg:mx-auto">
      <Navigation />
      <div className="fixed md:hidden block mb-4 top-16 sm:top-20 w-full md:left-1/2 z-40 py-5 px-4 md:p-8 border md:rounded-lg bg-background/95 backdrop-blur-lg md:w-fit  shadow-sm">
        <Timer textAlign="center" />
      </div>
      <div className="pt-20 sm:pt-36">
        <Hero />
        <ExperienceEliteTraining />
        <AppShowcase />
        <HighPerformerOptimized />
        <HowItWorks />
        <IntegrationsStrip />
        <BodyClockTeaser />
        <GamificationShowcase />
        <ScienceSection />
        <ExperienceElitePt2 />
        {/* <FounderSection /> */}
        <Community />
        <Footer />
        <FloatingQuizButton />
      </div>
    </div>
  );
};

export default Index;
