import { Smartphone, Zap, Clock } from 'lucide-react';
import { AppUICarousel } from './AppUICarousel';
import { useNavigate } from 'react-router-dom';

export const AppShowcase = () => {
  const navigate = useNavigate()
  return (
    <section className="py-20 bg-gradient-to-br from-background via-electric-blue/5 to-background">
      <div className="container mx-auto">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-electric-blue/10 text-electric-blue px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Smartphone className="w-4 h-4" />
              <span>App Interface</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-foreground">What SPiR</span>{' '}
              <span className="text-gradient">Looks Like</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-rubik">
              See how SPiR transforms complex biohacking into an intuitive, gamified experience.
              Every screen is designed to make peak performance feel effortless.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - App Carousel */}
            <div className="relative">
              {/* Background glow effects */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-electric-blue/10 via-electric-blue/5 to-transparent rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/3 right-1/3 w-56 h-56 bg-gradient-to-tl from-primary/8 via-primary/4 to-transparent rounded-full blur-2xl" />
              </div>

              <div className="relative z-10">
                <AppUICarousel />
              </div>
            </div>

            {/* Right Side - Features */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-electric-blue/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 font-rubik">
                      Gamified Progress Tracking
                    </h3>
                    <p className="text-muted-foreground font-rubik">
                      Watch your habits turn into XP, unlock achievements, and level up your performance.
                      Every action in SPiR feels like progress in your favorite game.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 font-rubik">
                      Smart Energy Mapping
                    </h3>
                    <p className="text-muted-foreground font-rubik">
                      Your personal body clock interface shows exactly when you'll be at peak performance.
                      No more guessing—just data-driven optimization.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-aqua/10 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="w-6 h-6 text-aqua" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 font-rubik">
                      All-in-One Dashboard
                    </h3>
                    <p className="text-muted-foreground font-rubik">
                      Replace your 10+ app stack with one intelligent platform. SPiR consolidates
                      everything you need for peak performance in a beautifully designed interface.
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="bg-gradient-to-r from-electric-blue/10 via-primary/10 to-aqua/10 border border-electric-blue/20 rounded-xl p-6">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-foreground mb-2 font-rubik">
                    Ready to Experience SPiR?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4 font-rubik">
                    Join thousands of high performers who've transformed their routines with SPiR
                  </p>
                  <button
                    className="btn-hero text-sm"
                    onClick={() =>  navigate('/quiz')}
                  >
                    Start Your Journey
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-electric-blue mb-1">4</div>
              <div className="text-sm text-muted-foreground">Different Modes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Tracked Metrics</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-aqua mb-1">∞</div>
              <div className="text-sm text-muted-foreground">Customization</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-neon-green mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Optimization</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};