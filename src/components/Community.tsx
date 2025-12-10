import { Users, Trophy, Target, Star } from 'lucide-react';
import { FlowBadge } from './FlowBadge';
import { useNavigate } from 'react-router-dom';

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Olympic Swimmer",
    avatar: "SC",
    quote: "SPiR transformed my training from grinding hours to strategic progression. The gamification keeps me motivated even on tough days.",
    stats: { level: 28, streak: 156, xp: "45.2K" }
  },
  {
    name: "Marcus Rodriguez",
    role: "Professional Runner",
    avatar: "MR",
    quote: "Finally, an app that understands elite training. The AI coaching rivals my personal coach's insights.",
    stats: { level: 31, streak: 203, xp: "52.7K" }
  },
  {
    name: "Emma Thompson",
    role: "CrossFit Champion",
    avatar: "ET",
    quote: "The flow states feature helped me achieve my personal best. This isn't just tracking—it's performance enhancement.",
    stats: { level: 24, streak: 89, xp: "38.1K" }
  }
];

const leaderboard = [
  { rank: 1, name: "Alex Thunder", xp: "67.2K", badge: "flow-master" },
  { rank: 2, name: "Maya Storm", xp: "65.8K", badge: "elite" },
  { rank: 3, name: "Jake Lightning", xp: "63.4K", badge: "elite" },
  { rank: 4, name: "Zoe Blaze", xp: "61.9K", badge: "beginner" },
  { rank: 5, name: "Ryan Power", xp: "60.3K", badge: "beginner" }
];

export const Community = () => {
  const navigate = useNavigate();

  return (
    <section id="community" className="py-24 relative">
      <div className="absolute inset-0 bg-electric-blue/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-rubik">
            <span className="text-gradient font-rubik">Join the Peak Performance Inner Circle</span>
          </h2>
          <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-6">
            <p className="text-xl font-rubik">SPiR isn't just an app—it's a community of humans who refuse to settle for average.</p>
            
            <div className="grid md:grid-cols-2 gap-6 text-base">
              <div>
                <h3 className="text-electric-blue font-semibold mb-2 font-rubik">Our Community Includes:</h3>
                <ul className="space-y-1 font-rubik">
                  <li>• Entrepreneurs optimizing for 60-hour work weeks</li>
                  <li>• Athletes using biohacks for competitive edge</li>
                  <li>• Biohacking enthusiasts sharing discoveries</li>
                  <li>• High-performers preventing burnout</li>
                </ul>
              </div>
              <div>
                <h3 className="text-electric-blue font-semibold mb-2 font-rubik">What Happens Inside:</h3>
                <ul className="space-y-1 font-rubik">
                  <li>• Weekly challenges that push your optimization game</li>
                  <li>• Protocol sharing and custom biohack discoveries</li>
                  <li>• Direct access to peak performance insights</li>
                  <li>• Accountability partners who understand your goals</li>
                </ul>
              </div>
            </div>
            
            <p className="text-electric-blue font-medium text-center font-rubik">
              The Standard: We're building a community where 'good enough' doesn't exist and mediocrity gets called out. Ready to level up?
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Community Stats */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-card/80 backdrop-blur-sm border border-electric-blue/20 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gradient mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Global Leaderboard
              </h3>
              
              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <div key={user.rank} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      user.rank === 1 ? 'bg-gradient-to-r from-electric-blue to-aqua text-charcoal' :
                      user.rank === 2 ? 'bg-gradient-to-r from-burnt-orange to-electric-blue text-charcoal' :
                      user.rank === 3 ? 'bg-gradient-to-r from-electric-blue to-neon-green text-charcoal' :
                      'bg-secondary text-muted-foreground'
                    }`}>
                      {user.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.xp} XP</div>
                    </div>
                    <FlowBadge 
                      type={user.badge as 'beginner' | 'elite' | 'flow-master'} 
                      label={user.badge === 'flow-master' ? 'Master' : user.badge === 'elite' ? 'Elite' : 'Rising'}
                      className="text-xs px-2 py-1"
                    />
                  </div>
                ))}
              </div>

              <button 
                className="w-full mt-4 btn-ghost"
                onClick={() => navigate('/quiz')}
              >
                View Full Leaderboard
              </button>
            </div>

            <div className="bg-card/80 backdrop-blur-sm border border-electric-blue/20 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gradient mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                Weekly Challenge
              </h3>
              
              <div className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-green">Iron Mind</div>
                  <div className="text-sm text-muted-foreground">Complete 7 days of mental training</div>
                </div>
                
                <div className="w-full bg-secondary h-3 rounded-full">
                  <div className="h-full bg-electric-blue rounded-full w-[73%]" />
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress: 73%</span>
                  <span className="text-electric-blue">5/7 days</span>
                </div>

                <div className="text-center pt-2">
                  <span className="text-xs text-muted-foreground">Reward: </span>
                  <FlowBadge type="elite" label="Mind Master" className="text-xs px-2 py-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="lg:col-span-2 space-y-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`bg-card/80 backdrop-blur-sm border rounded-xl p-6 animate-fade-in ${
                  index === 0 ? 'border-neon-green/30 shadow-[0_0_20px_hsl(var(--neon-green)/0.2)]' :
                  index === 1 ? 'border-burnt-orange/30 shadow-[0_0_20px_hsl(var(--burnt-orange)/0.2)]' :
                  'border-aqua/30 shadow-[0_0_20px_hsl(var(--aqua)/0.2)]'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-charcoal font-bold flex-shrink-0 ${
                    index === 0 ? 'bg-gradient-to-r from-neon-green to-electric-blue' :
                    index === 1 ? 'bg-gradient-to-r from-burnt-orange to-electric-blue' :
                    'bg-gradient-to-r from-aqua to-electric-blue'
                  }`}>
                    {testimonial.avatar}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className={`text-sm font-medium ${
                        index === 0 ? 'text-neon-green' :
                        index === 1 ? 'text-burnt-orange' :
                        'text-aqua'
                      }`}>{testimonial.role}</span>
                    </div>
                    
                    <blockquote className="text-muted-foreground italic mb-4">
                      "{testimonial.quote}"
                    </blockquote>
                    
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center space-x-1">
                        <Target className={`w-4 h-4 ${
                          index === 0 ? 'text-neon-green' :
                          index === 1 ? 'text-burnt-orange' :
                          'text-aqua'
                        }`} />
                        <span className="text-muted-foreground">Level {testimonial.stats.level}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-muted-foreground">{testimonial.stats.streak} day streak</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Trophy className={`w-4 h-4 ${
                          index === 0 ? 'text-neon-green' :
                          index === 1 ? 'text-burnt-orange' :
                          'text-aqua'
                        }`} />
                        <span className="text-muted-foreground">{testimonial.stats.xp} XP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-gradient">2.5K+</div>
            <div className="text-muted-foreground">Elite Athletes</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gradient">500M+</div>
            <div className="text-muted-foreground">Training Hours</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gradient">98%</div>
            <div className="text-muted-foreground">Performance Boost</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gradient">50+</div>
            <div className="text-muted-foreground">Countries</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-electric-blue/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gradient mb-4">
              Ready to Join the Elite?
            </h3>
            <p className="text-muted-foreground mb-6">
              Connect with professional athletes and transform your training experience.
            </p>
            <button 
              className="btn-hero"
              onClick={() => navigate('/quiz')}
            >
              Take Routine Quiz
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};