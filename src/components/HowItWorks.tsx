import { Clock, Zap, Award, ArrowRight, Target, Star, Medal } from 'lucide-react';
import { XPBar } from './XPBar';

const steps = [
  {
    icon: Clock,
    title: "Sync Your Data",
    subtitle: "Connect your wearables",
    description: "Connect your Oura, WHOOP, or Apple Watch. This provides best accuracy to map your unique circadian rhythm and energy patterns. If you don't use wearables then you can manually log.",
    visual: "hours"
  },
  {
    icon: Zap,
    title: "Get Your Daily Routine",
    subtitle: "AI creates your blueprint",
    description: "Every morning, receive a prescriptive routine loaded with biohacks tailored to your body's predicted peak hours.",
    visual: "xp"
  },
  {
    icon: Award,
    title: "Level Up Through Gamified Protocols",
    subtitle: "Turn habits into achievements",
    description: "Follow your personalized checklist. Earn XP for completing protocols. Use built-in timers, breathwork, and soundscapes.",
    visual: "flow"
  },
  {
    icon: Target,
    title: "Lock In Your Wins",
    subtitle: "Compound your gains",
    description: "End each day by 'locking in' your progress. Track streaks, celebrate achievements, and compound your performance gains.",
    visual: "result"
  }
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/5 via-transparent to-aqua/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-[1400px] mx-auto ">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-rubik">
            <span className="text-white">How</span>{' '}
            <span className="text-gradient">SPiR Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-rubik">
            Four simple steps to transform your routine into a consistently elite, gamified experience
          </p>
        </div>

        <div className="space-y-20">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={step.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}
              >
                {/* Content */}
                <div className={`space-y-6 ${isEven ? '' : 'lg:col-start-2'}`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-electric-blue to-aqua flex items-center justify-center glow-blue">
                      <Icon className="w-8 h-8 text-charcoal" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gradient font-rubik">{step.title}</div>
                      <div className="text-base text-muted-foreground font-rubik">{step.subtitle}</div>
                    </div>
                  </div>
                  
                  <p className="text-base text-muted-foreground leading-relaxed font-rubik">
                    {step.description}
                  </p>

                  <div className="flex items-center text-electric-blue font-medium group cursor-pointer">
                    <span>Learn more about this step</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Visual */}
                <div className={`${isEven ? '' : 'lg:col-start-1'} animate-fade-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                  {step.visual === 'hours' && (
                    <div className="bg-card/80 backdrop-blur-sm border border-electric-blue/20 rounded-2xl p-8 space-y-6">
                      <div className="text-center mb-6">
                        <div className="text-2xl font-bold text-gradient mb-2">Today's Logged Activities</div>
                        <div className="text-muted-foreground">Habits & Training Combined</div>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { activity: '🏃 Morning Run', time: '45 min', status: 'completed' },
                          { activity: '💧 Water Intake', time: '2.1L', status: 'completed' },
                          { activity: '🥗 Nutrition Log', time: '3 meals', status: 'completed' },
                          { activity: '😴 Sleep Quality', time: '8.2h', status: 'completed' },
                          { activity: '🧘 Mindfulness', time: '15 min', status: 'pending' }
                        ].map((item, i) => (
                          <div key={item.activity} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                            <span className="text-sm font-medium">{item.activity}</span>
                            <div className="flex items-center space-x-3">
                              <span className="text-sm text-electric-blue font-medium">{item.time}</span>
                              <div className={`w-3 h-3 rounded-full ${item.status === 'completed' ? 'bg-neon-green' : 'bg-secondary'}`} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {step.visual === 'xp' && (
                    <div className="bg-card/80 backdrop-blur-sm border border-electric-blue/20 rounded-2xl p-8 space-y-6">
                      <div className="text-center mb-4">
                        <div className="text-xl font-bold text-gradient mb-2">AI Analysis & Learning</div>
                        <div className="text-muted-foreground">Personalized insights from your data</div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-secondary/30 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">🏆 Achievement Unlocked</span>
                            <span className="text-xs text-electric-blue font-bold">NEW</span>
                          </div>
                          <div className="text-lg font-bold text-neon-green">Nutrition Consistency Pro</div>
                          <div className="text-sm text-muted-foreground">7 days of perfect macro tracking</div>
                        </div>

                        <div className="bg-secondary/30 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">🎯 Personalized Plan</span>
                            <span className="text-xs text-aqua font-bold">UPDATED</span>
                          </div>
                          <div className="text-lg font-bold text-electric-blue">Recovery Focus Week</div>
                          <div className="text-sm text-muted-foreground">Based on your sleep & HRV patterns</div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center">
                          <div className="bg-secondary/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-electric-blue">85%</div>
                            <div className="text-xs text-muted-foreground">Progress</div>
                          </div>
                          <div className="bg-secondary/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-neon-green">12</div>
                            <div className="text-xs text-muted-foreground">Insights</div>
                          </div>
                          <div className="bg-secondary/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-aqua">28</div>
                            <div className="text-xs text-muted-foreground">Streak</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {step.visual === 'flow' && (
                    <div className="bg-card/80 backdrop-blur-sm border border-electric-blue/20 rounded-2xl p-8 space-y-6">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-neon-green to-aqua flex items-center justify-center mb-4 animate-pulse glow-green">
                          <Medal className="w-12 h-12 text-charcoal" />
                        </div>
                        <div className="text-xl font-bold text-gradient">Flow State Achieved</div>
                        <div className="text-muted-foreground">Elite Performance Mode</div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="bg-secondary/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-electric-blue">98%</div>
                          <div className="text-xs text-muted-foreground">Focus</div>
                        </div>
                        <div className="bg-secondary/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-neon-green">142 hr</div>
                          <div className="text-xs text-muted-foreground">Peak</div>
                        </div>
                        <div className="bg-secondary/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-aqua">85%</div>
                          <div className="text-xs text-muted-foreground">Efficiency</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {step.visual === 'result' && (
                    <div className="bg-card/80 backdrop-blur-sm border border-electric-blue/20 rounded-2xl p-8 space-y-6">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-neon-green to-aqua flex items-center justify-center mb-4 animate-pulse glow-green">
                          <Star className="w-12 h-12 text-charcoal" />
                        </div>
                        <div className="text-xl font-bold text-gradient">Another Successful Day</div>
                        <div className="text-muted-foreground">Elite Performance Mode</div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="bg-secondary/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-electric-blue">37 / 42</div>
                          <div className="text-xs text-muted-foreground">Habits</div>
                        </div>
                        <div className="bg-secondary/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-neon-green">130</div>
                          <div className="text-xs text-muted-foreground">XP Earned</div>
                        </div>
                        <div className="bg-secondary/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-aqua">7</div>
                          <div className="text-xs text-muted-foreground">New Achievements</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Result Section */}
        <div className="text-center mt-20 space-y-8">
          <div className="bg-card/50 border border-electric-blue/20 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gradient mb-4 font-rubik">
              The Result
            </h3>
            <p className="text-lg text-muted-foreground font-rubik">
              Within 2 weeks, you'll notice more consistent energy, better focus timing, and sustainable high performance without the crash.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="btn-hero group flex items-center justify-center min-h-[48px] sm:min-h-[52px] text-base sm:text-lg font-semibold bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-background font-rubik"
              onClick={() => window.location.href = '/quiz'}
            >
              Order Customized Routine
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};