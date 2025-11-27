import { Smartphone, Zap, Clock } from 'lucide-react';
import { AppUICarousel } from './AppUICarousel';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, hoverScale, tapScale } from '@/lib/animations';

export const AppShowcase = () => {
  const navigate = useNavigate()
  return (
    <section className="py-20 bg-gradient-to-br from-background via-electric-blue/5 to-background">
      <div className="container mx-auto">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-flex items-center space-x-2 bg-electric-blue/10 text-electric-blue px-4 py-2 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Smartphone className="w-4 h-4" />
              <span>App Interface</span>
            </motion.div>
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 font-rubik"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.span className="text-foreground" variants={staggerItem}>What SPiR</motion.span>{' '}
              <motion.span className="text-gradient" variants={staggerItem}>Looks Like</motion.span>
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground max-w-3xl mx-auto font-rubik"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              See how SPiR transforms complex biohacking into an intuitive, gamified experience.
              Every screen is designed to make peak performance feel effortless.
            </motion.p>
          </motion.div>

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
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="space-y-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[
                  { icon: Zap, color: "bg-electric-blue/10", iconColor: "text-electric-blue", title: "Gamified Progress Tracking", description: "Watch your habits turn into XP, unlock achievements, and level up your performance. Every action in SPiR feels like progress in your favorite game." },
                  { icon: Clock, color: "bg-primary/10", iconColor: "text-primary", title: "Smart Energy Mapping", description: "Your personal body clock interface shows exactly when you'll be at peak performance. No more guessing—just data-driven optimization." },
                  { icon: Smartphone, color: "bg-aqua/10", iconColor: "text-aqua", title: "All-in-One Dashboard", description: "Replace your 10+ app stack with one intelligent platform. SPiR consolidates everything you need for peak performance in a beautifully designed interface." }
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div 
                      key={feature.title}
                      className="flex items-start space-x-4"
                      variants={staggerItem}
                      whileHover={{ x: 4 }}
                    >
                      <motion.div 
                        className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center flex-shrink-0`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                      </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 font-rubik">
                          {feature.title}
                    </h3>
                    <p className="text-muted-foreground font-rubik">
                          {feature.description}
                    </p>
                  </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Call to Action */}
              <motion.div 
                className="bg-gradient-to-r from-electric-blue/10 via-primary/10 to-aqua/10 border border-electric-blue/20 rounded-xl p-6"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-center">
                  <h4 className="text-lg font-bold text-foreground mb-2 font-rubik">
                    Ready to Experience SPiR?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4 font-rubik">
                    Join thousands of high performers who've transformed their routines with SPiR
                  </p>
                  <motion.button
                    className="btn-hero text-sm"
                    onClick={() =>  navigate('/quiz')}
                    whileHover={hoverScale}
                    whileTap={tapScale}
                  >
                    Start Your Journey
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              { value: "4", label: "Different Modes", color: "text-electric-blue" },
              { value: "50+", label: "Tracked Metrics", color: "text-primary" },
              { value: "∞", label: "Customization", color: "text-aqua" },
              { value: "24/7", label: "Optimization", color: "text-neon-green" }
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center"
                variants={staggerItem}
                whileHover={{ scale: 1.1, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`text-2xl md:text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};