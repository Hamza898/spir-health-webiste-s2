import { Apple, AppleIcon, LucideApple, Smartphone } from "lucide-react";
import { SafeImage } from "@/components/ui/safe-image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem, hoverScale, tapScale, slideInRight } from "@/lib/animations";

// Easing arrays
const easeOut = [0.16, 1, 0.3, 1] as const;
const easeInOut = [0.4, 0, 0.2, 1] as const;
const homeScreenImage = "/images/mobile-desktop.png";
const glow = "/images/glow.gif";

export const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_50%)]" />

      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-4 py-20 lg:py-32">
          <div className="max-w-[1400px] mx-auto">
            {/* Main Hero Content */}
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              {/* Left Content */}
              <motion.div 
                className="space-y-12"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.div className="space-y-8 font-rubik" variants={staggerContainer}>
                  {/* Headline */}
                  <motion.h1 
                    className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
                    variants={staggerContainer}
                  >
                    <motion.span 
                      className="block text-foreground"
                      variants={staggerItem}
                    >
                      What If You Had More Control
                    </motion.span>
                    <motion.span 
                      className="block bg-gradient-to-r from-primary via-primary to-electric-blue bg-clip-text text-transparent"
                      variants={staggerItem}
                    >
                      Over Your Best
                    </motion.span>
                    <motion.span 
                      className="block bg-gradient-to-r from-primary via-primary to-electric-blue bg-clip-text text-transparent"
                      variants={staggerItem}
                    >
                      Hours?
                    </motion.span>
                  </motion.h1>

                  {/* Subheadline */}
                  <motion.p 
                    className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-lg"
                    variants={staggerItem}
                  >
                    {/* Turn your wearable data into peak performance routines */}
                    SPiR Health is an all-in-one health tracker combined with a
                    routine & habit creator designed for regimented people that
                    want to create repeatable high functioning routines.
                  </motion.p>
                </motion.div>

                {/* Download Buttons & QR Code */}
                <motion.div 
                  className="flex flex-col lg:flex-row gap-6 items-start"
                  variants={staggerItem}
                >
                  <motion.div 
                    className="flex flex-col sm:flex-row gap-4"
                    variants={staggerContainer}
                  >
                    {/* iOS App Store Button */}
                    <motion.a
                      href=""
                      // href="/quiz"
                      className="group relative inline-flex gap-2 items-center justify-center bg-foreground text-background hover:bg-foreground/90 px-4 py-2 rounded-2xl font-semibold text-lg shadow-lg min-h-[64px]"
                      aria-label="Start your SPiR journey with our quiz"
                      whileHover={hoverScale}
                      whileTap={tapScale}
                      variants={staggerItem}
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
                      variants={staggerItem}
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
                  </motion.div>

                  {/* QR Code for 7-day trial (Desktop only) */}
                  <motion.div 
                    className="hidden lg:flex flex-col items-center bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 max-w-[140px]"
                    variants={staggerItem}
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-20 h-20 bg-foreground rounded-lg mb-2 flex items-center justify-center shadow-[0_0_9px_rgba(255,255,255,0.4)]">
                      <img
                        src="/spir-qr.svg"
                        alt="QR Code"
                        className="w-full h-full"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground text-center leading-tight">
                      Scan for
                      <br />
                      Prescriptive Routines
                    </p>
                  </motion.div>
                </motion.div>

                {/* Trust indicators */}
                <motion.div 
                  className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
                  variants={staggerItem}
                >
                  {[
                    { color: "bg-green-500", text: "Prescriptive Routines" },
                    { color: "bg-blue-500", text: "Planned Flow State" },
                    { color: "bg-electric-blue", text: "Gamified Consistency" }
                  ].map((item, index) => (
                    <motion.div 
                      key={item.text}
                      className="flex items-center space-x-2"
                      variants={staggerItem}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <div className={`w-2 h-2 ${item.color} rounded-full ${index === 0 ? 'animate-pulse' : ''}`} />
                      <span>{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Content - App Mockup */}
              <motion.div 
                className="relative flex justify-center lg:justify-end lg:flex-1"
                variants={slideInRight}
                initial="hidden"
                animate="visible"
              >
                {/* Background Integration Elements - Reduced intensity */}
                <div className="absolute inset-0 -z-10">
                  {/* Primary gradient orb - reduced opacity */}
                  <motion.div 
                    className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-br from-primary/15 via-primary/8 to-transparent rounded-full blur-3xl"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [0.6, 0.8, 0.6]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: easeInOut
                    }}
                  />
                  {/* Secondary accent orb - reduced opacity */}
                  <motion.div 
                    className="absolute bottom-1/3 left-1/3 w-56 h-56 bg-gradient-to-tl from-electric-blue/12 via-electric-blue/6 to-transparent rounded-full blur-2xl"
                    animate={{ 
                      scale: [1, 1.15, 1],
                      opacity: [0.5, 0.7, 0.5]
                    }}
                    transition={{ 
                      duration: 5,
                      repeat: Infinity,
                      ease: easeInOut,
                      delay: 1
                    }}
                  />
                  {/* Connecting gradient - more subtle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/5 via-background/3 to-transparent rounded-full" />
                </div>

                {/* Phone Mockup Container */}
                <motion.div 
                  className="relative z-10 transform lg:rotate-2"
                  whileHover={{ rotate: 0, scale: 1.1 }}
                  transition={{ duration: 0.5, ease: easeOut }}
                >
                  {/* Integrated shadow that blends with background */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-16 bg-gradient-to-r from-transparent via-primary/20 to-transparent rounded-full blur-xl" />

                  {/* Layered glow effects - reduced intensity */}
                  <div className="absolute -inset-8 bg-gradient-to-br from-primary/10 via-electric-blue/8 to-background/5 rounded-[3rem] blur-2xl opacity-60" />
                  <div className="absolute -inset-4 bg-gradient-to-t from-primary/15 via-transparent to-electric-blue/10 rounded-[2rem] blur-xl" />
                  {/* Inner shadow for better integration */}
                  <div className="absolute inset-2 bg-gradient-to-b from-transparent via-transparent to-background/20 rounded-[1.5rem] pointer-events-none" />

                  {/* Phone Mockup with integrated lighting */}
                  <div className="relative">
                    <SafeImage
                      src={homeScreenImage}
                      alt="SPiR app interface showing flow state tracking and performance analytics"
                      className="relative z-10 w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl h-auto object-contain drop-shadow-2xl"
                      style={{
                        filter:
                          "drop-shadow(0 25px 50px hsl(var(--primary) / 0.15)) drop-shadow(0 10px 25px rgba(174, 24, 174, 0.08))",
                        minWidth: "320px",
                      }}
                      loading="eager"
                      srcSet={`${homeScreenImage} 1x, ${homeScreenImage} 2x`}
                    />
                    {/* <SafeImage src={glow}
                    alt="Glow"
                    className='object-contain'
                    /> */}

                    {/* Reflection effect */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-gradient-to-b from-primary/10 to-transparent rounded-full blur-sm" />
                  </div>
                </motion.div>

                {/* Additional ambient lighting */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-electric-blue/20 to-transparent rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-primary/15 to-transparent rounded-full blur-xl" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Section Transition */}
        <div className="relative">
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-muted/30 to-transparent" />
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16">
            <div className="text-center space-y-6">
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
                Performance metrics that matter
              </p>
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                {[
                  { title: "Habit", subtitle: "Consistency", color: "text-electric-blue" },
                  { title: "Sleep", subtitle: "Quality", color: "text-burnt-orange" },
                  { title: "Flow", subtitle: "States", color: "text-aqua" },
                  { title: "XP", subtitle: "Progress", color: "text-neon-green" }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="bg-card/50 border border-border/50 rounded-lg p-4 text-center"
                    variants={staggerItem}
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`text-lg font-bold ${item.color}`}>
                      {item.title}
                  </div>
                  <div className="text-xs text-muted-foreground">
                      {item.subtitle}
                  </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
