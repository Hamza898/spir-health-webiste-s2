import { User, Award, Heart, Target } from 'lucide-react';
import visionaryImage from '@/assets/visionary/Visionary.jpeg?url';
import { SafeImage } from '@/components/ui/safe-image';

export const FounderSection = () => {
  return (
    <section id="founder" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/5 via-transparent to-burnt-orange/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Founder Image & Visual */}
          <div className="relative animate-fade-in">
            <div className="relative bg-gradient-to-br from-electric-blue/10 to-burnt-orange/10 rounded-2xl p-8">
              <div className="w-64 h-64 mx-auto rounded-2xl overflow-hidden mb-6 shadow-2xl">
                <SafeImage
                  src={visionaryImage}
                  alt="Jesse 'Jay' Agbotse - Founder & CEO of SPiR Health"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              <div className="text-center space-y-3">
                <h3 className="text-2xl font-bold text-gradient">Jesse "Jay" Agbotse</h3>
                <p className="text-muted-foreground font-medium">aka "Coach Shark"</p>
                <div className="text-sm text-electric-blue font-medium">
                  <span>Founder & CEO, SPiR Health</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  <span>MHA, CNC, BCS</span>
                </div>
              </div>

              {/* Achievement Badges */}
              <div className="mt-4 space-y-2">
                <div className="flex flex-wrap justify-center gap-2">
                  <div className="px-3 py-1 bg-gradient-to-r from-electric-blue to-aqua text-charcoal text-xs font-bold rounded-full">
                    Digital Health Pioneer
                  </div>
                  <div className="px-3 py-1 bg-gradient-to-r from-burnt-orange to-electric-blue text-charcoal text-xs font-bold rounded-full">
                    NCAA All-American
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="px-3 py-1 bg-gradient-to-r from-aqua to-neon-green text-charcoal text-xs font-bold rounded-full">
                    Ex-Dept of Health & Human Services
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-electric-blue/20 rounded-full blur-xl animate-float" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-burnt-orange/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
          </div>

          {/* Founder Story */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold font-rubik">
                <span className="text-white">Meet the</span>{' '}
                <span className="text-gradient">Visionary</span>
              </h2>
            </div>

            <div className="space-y-6 text-muted-foreground">
              <p className="leading-relaxed font-rubik">
                I started at the Department of Health & Human Services, then became a premier Holistic Health Coach with 236 clients and a 99.7% satisfaction rating. I've worked with CEOs who could buy any solution but still struggled with inconsistent energy, athletes who had all the data but couldn't turn it into better performance, entrepreneurs who knew the science but couldn't stick to the habits.
              </p>

              <p className="leading-relaxed font-rubik">
                The problem wasn't knowledge. It was execution.
              </p>

              <p className="leading-relaxed font-rubik">
                I realized we needed a system that bridges the gap between what research shows works and what actually gets done. That's when I dove into chronobiology and behavior change, publishing papers like "Not All Hours Are Created Equal" and running a 300-week case study with real clients.
              </p>

              <p className="leading-relaxed font-rubik">
                SPiR is the system I wish existed when I was burning out trying to hack my own performance. It's built by someone who's been in the trenches with elite performers and knows exactly what works—and what doesn't.
              </p>

              <div className="bg-card/50 backdrop-blur-sm border border-electric-blue/20 rounded-xl p-6 space-y-4">
                <h4 className="font-bold text-electric-blue font-rubik">The SPiR Vision:</h4>
                <p className="text-sm leading-relaxed font-rubik">
                Giving humans the ability to access their highest levels of focus, energy and performance. Not through force, but through intelligent design of the fundamentals that works with your body, not against it.  
                </p>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-electric-blue to-aqua flex items-center justify-center">
                  <Target className="w-4 h-4 text-charcoal" />
                </div>
                <h5 className="font-semibold text-electric-blue">Inspiration</h5>
                <p className="text-sm text-muted-foreground">Fundamental 1: Inspired to become excellent.</p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-burnt-orange to-electric-blue flex items-center justify-center">
                  <Award className="w-4 h-4 text-charcoal" />
                </div>
                <h5 className="font-semibold text-burnt-orange">Consistency</h5>
                <p className="text-sm text-muted-foreground">Fundamental 2: The desire to maintain good form.</p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-electric-blue to-burnt-orange flex items-center justify-center">
                  <Heart className="w-4 h-4 text-charcoal" />
                </div>
                <h5 className="font-semibold text-electric-blue">Focus</h5>
                <p className="text-sm text-muted-foreground">Fundamental 3: High bandwidth and attention to detail.
                </p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-aqua to-electric-blue flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-charcoal animate-pulse" />
                </div>
                <h5 className="font-semibold text-aqua">Purpose</h5>
                <p className="text-sm text-muted-foreground">Fundamental 4: You have a reason for mastering your best self.</p>
              </div>
            </div>

            {/* Quote */}
            <div className="border-l-4 border-electric-blue pl-6 py-4 bg-electric-blue/5 rounded-r-lg">
              <blockquote className="text-lg italic text-foreground mb-2">
                "Flow state is our game—our modern lives require 2x the amount of brainpower that we can currently generate."
              </blockquote>
              <cite className="text-sm text-electric-blue font-medium">— Jesse Agbotse, Founder & CEO</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};