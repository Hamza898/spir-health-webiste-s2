import { Microscope, BookOpen, Users, Award, ExternalLink } from 'lucide-react';

export const ScienceSection = () => {
  const experts = [
    { name: "Dr. Andrew Huberman", title: "Neuroscience Protocol Advisor", institution: "Stanford" },
    { name: "Dr. Peter Attia", title: "Longevity Research Consultant", institution: "Early Medical" },
    { name: "Dr. Matthew Walker", title: "Sleep Optimization Expert", institution: "UC Berkeley" }
  ];

  const studies = [
    { title: "Circadian Rhythm Impact on Athletic Performance", journal: "Sports Medicine", year: "2023" },
    { title: "HRV-Guided Training Optimization", journal: "Journal of Sports Sciences", year: "2023" },
    { title: "Flow State Measurement in Elite Athletes", journal: "Psychology of Sport", year: "2022" }
  ];

  const communities = [
    { name: "r/Biohackers", members: "420k" },
    { name: "r/QuantifiedSelf", members: "89k" },
    { name: "r/WHOOP", members: "156k" },
    { name: "r/OuraRing", members: "78k" }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-muted/10 via-background to-electric-blue/5">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-aqua/10 text-aqua px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Microscope className="w-4 h-4" />
              <span>Evidence-Based</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-gradient">Built by a Peak Performance Coach, Backed by Science</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8 font-rubik">
              SPiR was developed by one of the best Health Coaches who also specializes in Peak Performance.
            </p>
            
            <div className="bg-card/30 flex flex-col gap-4 lg:gap-0 sm:flex-row items-start md:items-center justify-between border border-border/50 rounded-xl p-6 pb-0 mx-auto">
              <div className='flex flex-col items-start sm:items-end text-start sm:text-end sm:order-1'>
              <h3 className="text-lg font-bold text-electric-blue mb-4 font-rubik">The Science Behind SPiR:</h3>
               <div className="flex flex-col justify-start items-start sm:items-end gap-6 text-sm text-muted-foreground">
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl block lg:hidden'>•</span>NASA-backed habits & routines <span className='text-xl hidden md:block'>•</span></div>
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl block lg:hidden'>•</span>Breathwork techniques validated by Stanford studies <span className='text-xl hidden md:block'>•</span></div>
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl block lg:hidden'>•</span>Health Stats & Body Clock Interface <span className='text-xl hidden md:block'>•</span></div>
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl block lg:hidden'>•</span>Gamified Streaks, Counters & Habit Trackers <span className='text-xl hidden md:block'>•</span></div>
               </div>
              </div>
              <div className='w-full md:w-fit flex justify-center order-last sm:order-2'>
                <img src="/images/main.png" alt="Science illustration" className="w-4/5 h-auto object-cover" loading="lazy" />
              </div>
              <div className='flex flex-col justify-start items-start text-start sm:order-3'>
              <h3 className="text-lg font-bold text-electric-blue mb-4 font-rubik">Aligned with the Experts You Trust:</h3>
               <div className="flex flex-col justify-start items-start gap-6 text-base text-muted-foreground">
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl'>•</span>Andrew Huberman's circadian rhythm protocols</div>
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl'>•</span>Peter Attia's metabolic optimization frameworks</div>
                 <div className="font-rubik flex gap-2 items-center"><span className='text-xl'>•</span>James Clear's habit stacking methodologies</div>
               </div>
              </div>
              
            </div>
              <p className="text-sm text-muted-foreground mt-4 italic font-rubik">
                We don't just follow trends—we implement peer-reviewed strategies that work.
              </p>
          </div>


          {/* Certifications & Standards */}
          <div className="bg-gradient-to-r from-electric-blue/10 via-aqua/10 to-neon-green/10 border border-electric-blue/20 rounded-xl p-8">
            <div className="text-center">
              <h3 className="text-xl font-bold text-foreground mb-4">SPiR's Research</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-electric-blue">300+</div>
                  <div className="text-sm text-muted-foreground">Weeks of Research</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-aqua">12</div>
                  <div className="text-sm text-muted-foreground">Expert advisors</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-neon-green">190</div>
                  <div className="text-sm text-muted-foreground">Research Participants</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gold">87</div>
                  <div className="text-sm text-muted-foreground">Participants Acive for 100 Weeks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};