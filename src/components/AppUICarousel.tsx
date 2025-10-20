import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { SafeImage } from '@/components/ui/safe-image';

// Import app UI images
import homeScreen from '@/assets/ui-assets/Home Screen.jpeg?url';
import lockInDay from '@/assets/ui-assets/Lock In Day.jpeg?url';
import normalMode from '@/assets/ui-assets/Normal Mode.jpeg?url';
import playMode from '@/assets/ui-assets/Play Mode.jpeg?url';

export const AppUICarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const appScreens = [
    {
      image: homeScreen,
      title: "Home Screen",
      description: "Your daily dashboard with peak performance insights and energy tracking"
    },
    {
      image: normalMode,
      title: "Normal Mode",
      description: "Track your habits, monitor your progress, and stay on top of your routines"
    },
    {
      image: playMode,
      title: "Play Mode",
      description: "Gamified experience with XP, achievements, and interactive challenges"
    },
    {
      image: lockInDay,
      title: "Lock In Day",
      description: "End-of-day summary where you lock in your wins and compound your gains"
    }
  ];

  // Auto-advance carousel every 4 seconds when playing
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % appScreens.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, appScreens.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? appScreens.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % appScreens.length);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative max-w-md mx-auto">
      {/* Main Carousel Container */}
      <div className="relative bg-gradient-to-br from-electric-blue/5 to-primary/5 rounded-3xl p-6 border border-electric-blue/20">
        {/* Phone Frame */}
        <div className="relative">
          {/* Image Container with Phone-like styling */}
          <div className="relative bg-black rounded-3xl p-2 shadow-2xl">
            <div className="relative bg-background rounded-2xl overflow-hidden aspect-[9/19.5]">
              {/* Screen Images */}
              <div className="relative w-full h-full">
                {appScreens.map((screen, index) => (
                  <div
                    key={screen.title}
                    className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                      index === currentIndex
                        ? 'opacity-100 translate-x-0'
                        : index < currentIndex
                        ? 'opacity-0 -translate-x-full'
                        : 'opacity-0 translate-x-full'
                    }`}
                  >
                    <SafeImage
                      src={screen.image}
                      alt={screen.description}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>

              {/* Screen Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <h3 className="text-white font-bold text-sm mb-1">
                  {appScreens[currentIndex].title}
                </h3>
                <p className="text-white/80 text-xs leading-tight">
                  {appScreens[currentIndex].description}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="absolute -left-4 top-1/2 -translate-y-1/2">
            <button
              onClick={goToPrevious}
              className="w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm border border-electric-blue/30 flex items-center justify-center hover:bg-electric-blue/20 transition-colors duration-200 shadow-lg"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 text-electric-blue" />
            </button>
          </div>

          <div className="absolute -right-4 top-1/2 -translate-y-1/2">
            <button
              onClick={goToNext}
              className="w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm border border-electric-blue/30 flex items-center justify-center hover:bg-electric-blue/20 transition-colors duration-200 shadow-lg"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 text-electric-blue" />
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-between mt-4">
          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {appScreens.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? 'bg-electric-blue w-6'
                    : 'bg-electric-blue/30 hover:bg-electric-blue/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="w-8 h-8 rounded-full bg-electric-blue/10 hover:bg-electric-blue/20 flex items-center justify-center transition-colors duration-200"
            aria-label={isPlaying ? 'Pause carousel' : 'Play carousel'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-electric-blue" />
            ) : (
              <Play className="w-4 h-4 text-electric-blue ml-0.5" />
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="w-full bg-electric-blue/20 h-1 rounded-full overflow-hidden">
            <div
              className="h-full bg-electric-blue transition-all duration-100 ease-linear"
              style={{
                width: `${((currentIndex + 1) / appScreens.length) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Screen Information */}
      <div className="text-center mt-4">
        <div className="text-sm text-muted-foreground">
          {currentIndex + 1} of {appScreens.length}
        </div>
      </div>
    </div>
  );
};