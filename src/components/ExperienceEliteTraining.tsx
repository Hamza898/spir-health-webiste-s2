import { Target, TrendingUp, Zap, CheckCircle } from "lucide-react";

export const ExperienceEliteTraining = () => {
  const benefits = [
    {
      icon: Target,
      title: "Predictable Peak Performance",
      description:
        "Stop guessing when you'll be 'on.' SPiR maps out your best hours, and gives you tools to control them.",
      bullets: [
        "Double your flow state frequency",
        "Sync peak hours with your Mobile Calendar",
        "Use custom (and premade) daily routines",
      ],
    },
    {
      icon: TrendingUp,
      title: "Burnout-Proof Optimization",
      description:
        "Track your energy and get guidance for adjusting to burnout.",
      bullets: [
        "Receive NASA-proven recovery protocols delivered daily",
        "Completes assigned habit checklists",
      ],
    },
    {
      icon: Zap,
      title: "One App, Zero Overwhelm",
      description:
        "Ditch the 10+ app stack using our gamified platform that makes optimization feel like leveling up, not work.",
      bullets: [
        "Meta-track everything from sleep, fasting, steps, to habit streaks",
        "Wearable data that finally gives you actions, not just numbers",
        "Friendly to people who don't use wearables",
      ],
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-muted/10 via-background to-muted/10">
      <div className="container mx-auto px-6">
        <div className="max-[1400px] ">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Target className="w-4 h-4" />
              <span>Master Your Peak Hours</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-foreground">Master the art of</span>{" "}
              <span className="text-gradient">consistent excellence</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-rubik">
              Not all hours are created equal - there's 168 hours in a week, but
              you only get 15-25 peak performance hours.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Side - Benefits */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex items-start space-x-4 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2 font-rubik">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground mb-3 font-rubik">
                        {benefit.description}
                      </p>
                      <ul className="space-y-1">
                        {benefit.bullets.map((bullet, bulletIndex) => (
                          <li
                            key={bulletIndex}
                            className="text-sm text-muted-foreground flex items-start font-rubik"
                          >
                            <span className="text-electric-blue mr-2">•</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Side - Elite Training Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 via-electric-blue/10 to-aqua/10 rounded-xl p-8 border border-border/50">
                <div className="text-center space-y-6">
                  <div className="text-sm text-primary font-medium uppercase tracking-wide font-rubik font-bold">
                    Elite Performance Metrics
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card/50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-electric-blue font-rubik">
                        96%
                      </div>
                      <div className="text-xs text-muted-foreground font-rubik">
                        Habit Consistency
                      </div>
                    </div>
                    <div className="bg-card/50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-aqua font-rubik">
                        8.4
                      </div>
                      <div className="text-xs text-muted-foreground font-rubik">
                        Flow Score
                      </div>
                    </div>
                    <div className="bg-card/50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-neon-green font-rubik">
                        -34%
                      </div>
                      <div className="text-xs text-muted-foreground font-rubik">
                        Brain Fog
                      </div>
                    </div>
                    <div className="bg-card/50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-burnt-orange font-rubik">
                        127
                      </div>
                      <div className="text-xs text-muted-foreground font-rubik">
                        Day Streak
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-muted-foreground italic">
                      "The difference between good and elite is consistency in
                      the fundamentals."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="https://apps.apple.com/pk/app/spir-health/id6744603816"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn-hero">Launch Your Regimen →</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
