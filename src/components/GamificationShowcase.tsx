import { Trophy, Zap, Target, Calendar, Star, Award } from 'lucide-react';
import { XPBar } from './XPBar';
import { StreakCounter } from './StreakCounter';

export const GamificationShowcase = () => {
  const achievements = [
    { name: 'Flow State Master', description: '10 consecutive flow sessions', icon: Zap, rarity: 'legendary' },
    { name: 'Early Bird', description: '30-day morning routine streak', icon: Calendar, rarity: 'epic' },
    { name: 'HRV Optimizer', description: 'Improved HRV by 15%', icon: Target, rarity: 'rare' },
    { name: 'Sleep Champion', description: '90% sleep score for 7 days', icon: Star, rarity: 'common' }
  ];

  const rarityColors = {
    legendary: 'text-gold',
    epic: 'text-electric-blue',
    rare: 'text-aqua',
    common: 'text-neon-green'
  };

  const rarityBorders = {
    legendary: 'border-gold/50 bg-gold/5',
    epic: 'border-electric-blue/50 bg-electric-blue/5',
    rare: 'border-aqua/50 bg-aqua/5',
    common: 'border-neon-green/50 bg-neon-green/5'
  };

  return (
    <section className="py-16 bg-gradient-to-br from-muted/10 via-background to-muted/10">
      <div className="container mx-auto px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-neon-green/10 text-neon-green px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Trophy className="w-4 h-4" />
              <span>Gamified Progress</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-gradient">Level Up Your Life Like Your Favorite Game</span>
            </h2>
            <div className="text-lg text-muted-foreground max-w-3xl mx-auto space-y-4">
              {/* <p className="font-rubik">Let's face it. Living a lifestyle full of the fundamentals is boring as hell.</p>
              <p className="font-rubik">That's why 90% of average people quit within 30 days.... but you're not average</p>
              <p className="font-rubik">Earn XP for hitting peak performance windows, unlock new biohacks as you level up.</p> */}
              <p className="text-electric-blue font-medium font-rubik">It's like Duolingo met Oura and had a high-performing baby.</p>
            </div>
            <div className="text-center my-6">
            <div className="inline-flex items-center space-x-4 bg-card/30 border border-border/50 rounded-full px-6 py-3">
              <span className="text-sm text-muted-foreground">Avg SPiR User tracks</span>
              <span className="text-lg font-bold text-electric-blue">50 Habits/day</span>
            </div>
          </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Left Side - Progress Systems */}
            <div className="space-y-6">
              <div className="bg-card/50 border border-border/50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center">
                  <Zap className="w-5 h-5 text-electric-blue mr-2" />
                  Character Progression
                </h3>
                <XPBar currentXP={1247} maxXP={2000} level={12} className="mb-4" />
                <div className="text-sm text-muted-foreground">
                  <p>Next unlock: <span className="text-aqua">Advanced Flow Protocols</span></p>
                </div>
              </div>

              <div className="bg-card/50 border border-border/50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center">
                  <Calendar className="w-5 h-5 text-burnt-orange mr-2" />
                  Streak Systems
                </h3>
                <StreakCounter streak={23} goal={30} />
              </div>
            </div>

            {/* Right Side - Achievements */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center">
                <Award className="w-5 h-5 text-gold mr-2" />
                Recent Achievements
              </h3>
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div 
                    key={achievement.name}
                    className={`flex items-center space-x-4 p-4 rounded-lg border transition-all duration-300 hover:scale-105 ${rarityBorders[achievement.rarity as keyof typeof rarityBorders]}`}
                  >
                    <div className={`w-12 h-12 rounded-lg bg-card flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${rarityColors[achievement.rarity as keyof typeof rarityColors]}`} />
                    </div>
                    <div className="flex-1">
                      <div className={`font-bold ${rarityColors[achievement.rarity as keyof typeof rarityColors]}`}>
                        {achievement.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {achievement.description}
                      </div>
                      <div className="text-xs text-muted-foreground capitalize mt-1">
                        {achievement.rarity} achievement
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

         
        </div>
      </div>
    </section>
  );
};