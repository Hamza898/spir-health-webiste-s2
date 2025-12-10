import { Users, Zap, Target, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { hoverScale, tapScale } from '@/lib/animations';

export const ExperienceElitePt2 = () => {
  const features = [
    {
      icon: Zap,
      title: "Full access to SPiR Season 1",
      description: "Complete biohacking platform"
    },
    {
      icon: Target,
      title: "Body Clock Map",
      description: "Circadian rhythm optimization"
    },
    {
      icon: CheckCircle,
      title: "50+ evidence-based protocols",
      description: "NASA-backed performance strategies"
    },
    {
      icon: Users,
      title: "7-day User support from our team",
      description: "Help shape the future of SPiR"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-electric-blue/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-2 bg-electric-blue/10 text-electric-blue px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              <span>To The Moon</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-gradient">Become Peak with SPiR</span>
            </h2>
            <div className="max-w-2xl mx-auto mb-8 space-y-4">
              <p className="text-lg text-muted-foreground font-rubik font-bold">
              DOWNLOAD TODAY AND SHAPE THE FUTURE 
              </p>
              {/* <p className="text-lg text-muted-foreground font-rubik">
                Download the current version to get early access and help shape the future of human optimization.
              </p> */}
              <h3 className="text-xl font-bold text-foreground font-rubik">What you get immediately:</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-card/50 border border-border/50 rounded-lg p-6 text-left">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-electric-blue/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-electric-blue" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1 font-rubik">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground font-rubik">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-card/30 border border-border/50 rounded-xl p-8 mb-8">
            <p className="text-xl font-bold text-electric-blue mb-4 font-rubik">
              "No long-term commitments. Just results."
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground font-rubik">Start Optimizing Today</h3>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* iOS App Store Button */}
              <motion.a
                href=""
                className="group relative inline-flex gap-2 items-center justify-center bg-foreground text-background hover:bg-foreground/90 px-4 py-2 rounded-2xl font-semibold text-lg shadow-lg min-h-[64px]"
                aria-label="Start your SPiR journey with our quiz"
                whileHover={hoverScale}
                whileTap={tapScale}
              >
                <img
                  src="/images/apple-icons.svg"
                  alt="Apple icons"
                  className="w-auto h-auto -translate-y-1"
                />
                <div className="text-left">
                  <div className="text-sm opacity-90">
                    Download on the
                  </div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </motion.a>

              {/* Google Play Store Button */}
              <motion.a
                href=""
                className="group relative gap-2 min-h-full inline-flex items-center justify-center border-2 border-border bg-background/50 backdrop-blur-sm text-foreground hover:bg-muted/50 px-4 py-4 rounded-2xl font-semibold text-lg"
                aria-label="Start your SPiR journey with our quiz"
                whileHover={hoverScale}
                whileTap={tapScale}
              >
                <img
                  src="/images/google-play-icon.png"
                  alt="Apple icons"
                  className="w-auto h-auto -translate-y-1"
                />
                <div className="text-left flex flex-col">
                  <div className="text-sm opacity-70">Coming Soon to</div>
                  <div className="text-lg font-bold truncate">
                    Google Play
                  </div>
                </div>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};