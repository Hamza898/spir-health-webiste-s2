import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { ExperienceEliteTraining } from '@/components/ExperienceEliteTraining';
import { AppShowcase } from '@/components/AppShowcase';
import { HowItWorks } from '@/components/HowItWorks';
import { IntegrationsStrip } from '@/components/IntegrationsStrip';
import { BodyClockTeaser } from '@/components/BodyClockTeaser';
import { GamificationShowcase } from '@/components/GamificationShowcase';
import { HighPerformerOptimized } from '@/components/HighPerformerOptimized';
import { ScienceSection } from '@/components/ScienceSection';
import { ExperienceElitePt2 } from '@/components/ExperienceElitePt2';
import { FounderSection } from '@/components/FounderSection';
import { Community } from '@/components/Community';
import { Footer } from '@/components/Footer';
import { FloatingQuizButton } from '@/components/quiz/FloatingQuizButton';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ExperienceEliteTraining />
      <AppShowcase />
      <HowItWorks />
      <IntegrationsStrip />
      <BodyClockTeaser />
      <GamificationShowcase />
      <HighPerformerOptimized />
      <ScienceSection />
      <ExperienceElitePt2 />
      <FounderSection />
      <Community />
      <Footer />
      <FloatingQuizButton />
    </div>
  );
};

export default Index;
