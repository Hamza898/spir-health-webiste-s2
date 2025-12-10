import { Brain, Clock, Zap, Target, Calendar, Focus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const HighPerformerOptimized = () => {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const handleQuizClick = () => {
    navigate('/quiz');
  };
  const features = [
    {
      icon: Clock,
      title: "All-In-One",
      description: "You've tried the app stack: Oura + Calm + Atomic Habits + whatever Andrew Huberman mentioned last week."
    },
    {
      icon: Zap,
      title: "Bulletproof Consistency", 
      description: "Entrepreneurs preventing burnout while scaling."
    },
    {
      icon: Target,
      title: "Actionable Insights",
      description: "Wearable power users tired of just collecting data"
    },
    {
      icon: Calendar,
      title: "Performance-Friendly",
      description: "Neurodivergent high-achievers needing predictable focus blocks"
    }
  ];

  // Success stories for different ICP tiers
  const testimonials = [
    {
      tier: "Tier 2: Health-Conscious Professionals",
      quote: "SPiR helped me discover my natural rhythm. I'm most creative at 2pm, not 9am like everyone says. Now I schedule my most important work during my actual peak hours.",
      author: "Sarah K., Marketing Director",
      handle: "@SarahOptimizes",
      motivation: "Wants to optimize performance without sacrificing work-life balance"
    },
    {
      tier: "Tier 3: Entrepreneurs & Founders",
      quote: "Running a startup while maintaining peak performance seemed impossible until SPiR. Now I can predict my energy cycles and plan accordingly. Game changer for sustainable hustle.",
      author: "Marcus T., Tech Founder",
      handle: "@MarcusBuilds",
      motivation: "Seeks sustainable high performance to scale their business"
    },
    {
      tier: "Tier 5: Elite Athletes & Performers",
      quote: "The precision of SPiR's biometric integration is unmatched. I can see exactly how my training affects my HRV and recovery. It's like having a performance lab in my pocket.",
      author: "Alex R., Professional Triathlete",
      handle: "@AlexRacesLife",
      motivation: "Demands elite-level optimization for competitive advantage"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-background via-electric-blue/5 to-background">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-electric-blue/10 text-electric-blue px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Brain className="w-4 h-4" />
              <span>High Performer Optimized</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-gradient">Built for High-Performance Optimizers</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-rubik">
            SPiR is designed for regimented people that want to create repeatable high functioning routines.
            </p>
          </div>

          {/* <div className="grid md:grid-cols-2 gap-8 mb-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-card/50 border border-electric-blue/20 rounded-xl p-6 hover:border-electric-blue/40 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-electric-blue/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-electric-blue" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2 font-rubik">{feature.title}</h3>
                      <p className="text-muted-foreground font-rubik">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div> */}

          {/* Success Stories Carousel */}
          <div className="bg-gradient-to-r from-electric-blue/10 via-aqua/10 to-electric-blue/10 border border-electric-blue/20 rounded-xl p-8 relative">
            <div className="text-center">
              <div className="text-sm text-electric-blue font-medium mb-4">Success Stories</div>
              
              {/* Carousel Content */}
              <div className="relative overflow-hidden">
                <div className="transition-all duration-500 ease-in-out">
                  <blockquote className="text-lg text-foreground mb-4 italic">
                    "{testimonials[currentTestimonial].quote}"
                  </blockquote>
                  <div className="text-sm text-muted-foreground mb-2">
                    — {testimonials[currentTestimonial].author}, 
                    {/* {testimonials[currentTestimonial].handle} */}
                  </div>
                  <div className="text-xs text-electric-blue/70 italic">
                    {testimonials[currentTestimonial].motivation}
                  </div>
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-center space-x-4 mt-6">
                <button 
                  onClick={prevTestimonial}
                  className="w-8 h-8 rounded-full bg-electric-blue/20 hover:bg-electric-blue/30 flex items-center justify-center transition-colors duration-200"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4 text-electric-blue" />
                </button>
                
                {/* Dots */}
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                        index === currentTestimonial ? 'bg-electric-blue' : 'bg-electric-blue/30'
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={nextTestimonial}
                  className="w-8 h-8 rounded-full bg-electric-blue/20 hover:bg-electric-blue/30 flex items-center justify-center transition-colors duration-200"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4 text-electric-blue" />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-muted-foreground mb-6 font-rubik">
              Sound familiar? You're exactly who we built SPiR for.
            </p>
            <button 
              className="btn-hero"
              onClick={handleQuizClick}
            >
              Take Routine Quiz
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};