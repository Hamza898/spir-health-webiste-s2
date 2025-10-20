import { Smartphone, Watch, Zap, Heart, Brain, Activity } from 'lucide-react';

const integrations = [
  { name: 'Oura Ring', icon: Heart, color: 'text-red-400' },
  { name: 'WHOOP', icon: Activity, color: 'text-yellow-400' },
  { name: 'Apple Watch', icon: Watch, color: 'text-blue-400' },
  { name: 'Garmin', icon: Zap, color: 'text-green-400' },
  { name: 'Apple Health', icon: Smartphone, color: 'text-purple-400' },
  { name: 'HRV4Training', icon: Brain, color: 'text-aqua' }
];

export const IntegrationsStrip = () => {
  return (
    <section className="py-8 bg-card/30 border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium">
            Connects with your existing stack
          </p>
        </div>
        <div className="flex justify-center items-center space-x-8 md:space-x-12 opacity-60 hover:opacity-100 transition-opacity duration-300">
          {integrations.map((integration) => {
            const Icon = integration.icon;
            return (
              <div key={integration.name} className="flex flex-col items-center space-y-2 group">
                <Icon className={`w-8 h-8 ${integration.color} group-hover:scale-110 transition-transform duration-200`} />
                <span className="text-xs text-muted-foreground hidden md:block">{integration.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};