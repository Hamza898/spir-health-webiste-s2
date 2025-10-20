import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronUp, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const FloatingQuizButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 200px
      setIsVisible(window.scrollY > 200);
      
      // Collapse after 3 seconds of no interaction
      const timer = setTimeout(() => {
        setIsExpanded(false);
      }, 3000);

      return () => clearTimeout(timer);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={() => navigate('/quiz')}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setTimeout(() => setIsExpanded(false), 1000)}
        className={`transition-all duration-300 shadow-lg hover:shadow-xl ${
          isExpanded 
            ? 'w-auto px-4 py-3 h-12' 
            : 'w-12 h-12 px-0'
        } bg-primary hover:bg-primary/90 text-primary-foreground rounded-full relative z-10`}
      >
        <Target className="w-5 h-5 shrink-0" />
        <span className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${
          isExpanded ? 'w-auto ml-2 opacity-100' : 'w-0 ml-0 opacity-0'
        }`}>
          Take Quiz
        </span>
      </Button>
      
      {/* Pulse animation - only show when collapsed */}
      {!isExpanded && (
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping -z-10" />
      )}
    </div>
  );
};