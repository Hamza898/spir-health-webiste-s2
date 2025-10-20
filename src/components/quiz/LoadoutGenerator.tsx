import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { QuizResults, QuizResponse } from '@/types/quiz';
import html2canvas from 'html2canvas';
import {
  Download, Sunrise, Dumbbell, Footprints, Droplets,
  Utensils, Headphones, Calendar, Coffee, Sun, Brain, Waves,
  CheckSquare, Clock, Ban, Activity, Moon, Sunset, Bed
} from 'lucide-react';

interface LoadoutGeneratorProps {
  results: QuizResults;
  responses: QuizResponse[];
  isOpen: boolean;
  onClose: () => void;
}

export const LoadoutGenerator = ({ results, responses, isOpen, onClose }: LoadoutGeneratorProps) => {
  const [userName, setUserName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const loadoutRef = useRef<HTMLDivElement>(null);

  const getChronotype = () => {
    const wakeTimeResponse = responses.find(r => r.questionId === 'sleep-chronotype');
    const wakeTimeValue = wakeTimeResponse?.answer || 3;

    if (wakeTimeValue >= 4) return { type: 'EARLY BIRD', color: '#C9A26A' };
    if (wakeTimeValue === 3) return { type: 'THIRD BIRD', color: '#C9A26A' };
    return { type: 'NIGHT OWL', color: '#C9A26A' };
  };

  const handleGenerate = async () => {
    if (!userName.trim()) return;

    setIsGenerating(true);

    setTimeout(async () => {
      if (loadoutRef.current) {
        try {
          const canvas = await html2canvas(loadoutRef.current, {
            backgroundColor: '#ffffff',
            scale: 2,
            useCORS: true,
            logging: false,
          });

          const link = document.createElement('a');
          link.download = `${userName.replace(/\s+/g, '-')}-SPiR-Loadout.png`;
          link.href = canvas.toDataURL('image/png', 1.0);
          link.click();
        } catch (error) {
          console.error('Error generating image:', error);
        }
      }
      setIsGenerating(false);
    }, 500);
  };

  const chronotype = getChronotype();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generate Your Custom SPiR Loadout</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          {userName && (
            <div
              ref={loadoutRef}
              style={{
                width: '846px',
                height: '1014px',
                fontFamily: 'Arial, Helvetica, sans-serif',
                backgroundColor: 'white'
              }}
            >
              {/* Header */}
              <div style={{
                backgroundColor: '#2B6CB0',
                padding: '10px 16px',
                borderBottom: '8px solid #1a1a1a'
              }}>
                <div style={{
                  border: '5px solid white',
                  padding: '14px 24px'
                }}>
                  <div style={{
                    color: 'white',
                    fontSize: '96px',
                    fontWeight: '700',
                    fontFamily: "'Rubik', Arial, sans-serif",
                    letterSpacing: '8px',
                    textAlign: 'center',
                    lineHeight: '1',
                    textTransform: 'uppercase'
                  }}>
                    YOUR GIFT
                  </div>
                </div>
              </div>

              {/* Main Container */}
              <div style={{
                display: 'flex',
                height: 'calc(100% - 105px)',
                border: '8px solid #1a1a1a',
                borderTop: 'none',
                backgroundColor: 'white'
              }}>
                {/* Chronotype Strip */}
                <div style={{
                  width: '48px',
                  backgroundColor: chronotype.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRight: '2px solid #1a1a1a'
                }}>
                  <div style={{
                    transform: 'rotate(-90deg)',
                    whiteSpace: 'nowrap',
                    color: 'white',
                    fontSize: '56px',
                    fontWeight: 'bold',
                    letterSpacing: '1.5px'
                  }}>
                    DAY 1 - CUSTOM LOADOUT - {chronotype.type}
                  </div>
                </div>

                {/* Time Column */}
                <div style={{
                  width: '60px',
                  backgroundColor: '#1a1a1a',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-evenly',
                  padding: '24px 6px',
                  borderRight: '2px solid #1a1a1a'
                }}>
                  {['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM', '12AM'].map((time) => (
                    <div key={time} style={{
                      backgroundColor: '#2a2a2a',
                      color: 'white',
                      fontSize: '22px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      padding: '6px 4px',
                      borderRadius: '3px',
                      marginBottom: '2px'
                    }}>
                      {time}
                    </div>
                  ))}
                </div>

                {/* Schedule Column */}
                <div style={{
                  width: '256px',
                  backgroundColor: '#f0f0f0',
                  padding: '14px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}>
                  {/* Empty space before GYM (6AM-6:30AM) */}
                  <div style={{ height: '30px' }}></div>

                  {/* GYM (6:30AM-8AM = 1.5 hours) */}
                  <div style={{
                    backgroundColor: '#F5A74E',
                    border: '4px solid #E89632',
                    borderRadius: '8px',
                    height: '110px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '64px',
                    fontWeight: 'bold',
                    lineHeight: '1'
                  }}>
                    GYM
                  </div>

                  {/* DAY PREP (8AM-10AM = 2 hours) */}
                  <div style={{
                    backgroundColor: '#5BA3E0',
                    border: '4px solid #4A8BC7',
                    borderRadius: '8px',
                    height: '130px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '48px',
                    fontWeight: 'bold',
                    lineHeight: '1'
                  }}>
                    DAY PREP
                  </div>

                  {/* WORK (10AM-6PM = 8 hours) */}
                  <div style={{
                    backgroundColor: '#8B67C4',
                    border: '4px solid #7551AD',
                    borderRadius: '8px',
                    height: '380px',
                    color: 'white',
                    fontSize: '80px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    paddingTop: '60px',
                    position: 'relative',
                    lineHeight: '1'
                  }}>
                    WORK
                    {/* LUNCH overlay (around 1PM = 3 hours into WORK) */}
                    <div style={{
                      position: 'absolute',
                      top: '150px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: '#C9A76E',
                      border: '3px solid #B89557',
                      borderRadius: '20px',
                      padding: '10px 26px',
                      fontSize: '40px',
                      fontWeight: 'bold',
                      color: 'white',
                      lineHeight: '1'
                    }}>
                      LUNCH
                    </div>
                  </div>

                  {/* Empty space (6PM-10PM = 4 hours) */}
                  <div style={{ height: '200px' }}></div>

                  {/* WIND DOWN (10PM-12AM = 2 hours) */}
                  <div style={{
                    backgroundColor: '#5BA3E0',
                    border: '4px solid #4A8BC7',
                    borderRadius: '8px',
                    height: '90px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '56px',
                    fontWeight: 'bold',
                    lineHeight: '1'
                  }}>
                    WIND DOWN
                  </div>
                </div>

                {/* Energy Zones Column */}
                <div style={{
                  width: '144px',
                  backgroundColor: '#d8d8d8',
                  borderLeft: '2px solid #1a1a1a',
                  borderRight: '2px solid #1a1a1a',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '14px 8px',
                  gap: '8px'
                }}>
                  {/* WAKE UP */}
                  <div style={{
                    backgroundColor: '#73B9E8',
                    border: '3px solid #5FA5D4',
                    borderRadius: '8px',
                    padding: '22px 10px',
                    textAlign: 'center',
                    color: 'white'
                  }}>
                    <div style={{ fontSize: '34px', fontWeight: 'bold', lineHeight: '1.1' }}>WAKE</div>
                    <div style={{ fontSize: '34px', fontWeight: 'bold', lineHeight: '1.1' }}>UP</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
                      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                        <path d="M24 38V10M16 18l8-8 8 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                        <circle cx="24" cy="20" r="6" stroke="white" strokeWidth="2.5" fill="none"/>
                        <path d="M24 8v4M24 28v4M36 20h-4M12 20h4M32 12l-2 2M18 26l-2 2M32 28l-2-2M18 14l-2 2" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>

                  {/* 1ST WIND */}
                  <div style={{
                    backgroundColor: '#7AC872',
                    border: '3px solid #68B460',
                    borderRadius: '8px',
                    padding: '36px 10px',
                    textAlign: 'center',
                    color: 'white',
                    height: '170px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}>
                    <div style={{ fontSize: '40px', fontWeight: 'bold', lineHeight: '1.1' }}>1ST</div>
                    <div style={{ fontSize: '40px', fontWeight: 'bold', lineHeight: '1.1' }}>WIND</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '10px 0' }}>
                      <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
                        <path d="M24 38V10M16 18l8-8 8 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <svg width="20" height="38" viewBox="0 0 24 48" fill="none">
                        <rect x="4" y="6" width="16" height="36" rx="2" stroke="white" strokeWidth="2.5" fill="none"/>
                        <rect x="4" y="28" width="16" height="14" fill="white"/>
                      </svg>
                    </div>
                  </div>

                  {/* ENERGY ZONES */}
                  <div style={{
                    padding: '6px',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: '#777',
                      letterSpacing: '0.5px'
                    }}>
                      ENERGY ZONES
                    </div>
                  </div>

                  {/* MID DAY DIP */}
                  <div style={{
                    backgroundColor: '#73B9E8',
                    border: '3px solid #5FA5D4',
                    borderRadius: '8px',
                    padding: '26px 10px',
                    textAlign: 'center',
                    color: 'white'
                  }}>
                    <div style={{ fontSize: '30px', fontWeight: 'bold', lineHeight: '1.1' }}>MID</div>
                    <div style={{ fontSize: '30px', fontWeight: 'bold', lineHeight: '1.1' }}>DAY</div>
                    <div style={{ fontSize: '30px', fontWeight: 'bold', lineHeight: '1.1' }}>DIP</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
                      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                        <path d="M24 10v28M32 30l-8 8-8-8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <svg width="18" height="32" viewBox="0 0 24 48" fill="none">
                        <rect x="4" y="6" width="16" height="36" rx="2" stroke="white" strokeWidth="2.5" fill="none"/>
                        <rect x="4" y="6" width="16" height="18" fill="white"/>
                      </svg>
                    </div>
                  </div>

                  {/* 2ND WIND */}
                  <div style={{
                    backgroundColor: '#7AC872',
                    border: '3px solid #68B460',
                    borderRadius: '8px',
                    padding: '36px 10px',
                    textAlign: 'center',
                    color: 'white',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}>
                    <div style={{ fontSize: '40px', fontWeight: 'bold', lineHeight: '1.1' }}>2ND</div>
                    <div style={{ fontSize: '40px', fontWeight: 'bold', lineHeight: '1.1' }}>WIND</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '8px 0' }}>
                      <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
                        <path d="M24 38V10M16 18l8-8 8 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <svg width="20" height="38" viewBox="0 0 24 48" fill="none">
                        <rect x="4" y="6" width="16" height="36" rx="2" stroke="white" strokeWidth="2.5" fill="none"/>
                        <rect x="4" y="10" width="16" height="32" fill="white"/>
                      </svg>
                    </div>
                  </div>

                  {/* UNWIND */}
                  <div style={{
                    backgroundColor: '#73B9E8',
                    border: '3px solid #5FA5D4',
                    borderRadius: '8px',
                    padding: '22px 10px',
                    textAlign: 'center',
                    color: 'white'
                  }}>
                    <div style={{ fontSize: '34px', fontWeight: 'bold', lineHeight: '1.1' }}>UNWIND</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
                      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                        <path d="M24 10v28M32 30l-8 8-8-8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                        <path d="M24 32c-4 0-7-3-7-7M31 25c0 4-3 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                        <circle cx="17" cy="20" r="2" fill="white"/>
                        <circle cx="31" cy="20" r="2" fill="white"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Habit Icons Column */}
                <div style={{
                  width: '326px',
                  backgroundColor: '#535353',
                  display: 'flex',
                  flexDirection: 'row',
                  borderRight: '2px solid #1a1a1a'
                }}>
                  {/* Vertical Text on Left Side */}
                  <div style={{
                    width: '60px',
                    backgroundColor: '#535353',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRight: '2px solid #2a2a2a'
                  }}>
                    <div style={{
                      transform: 'rotate(-90deg)',
                      whiteSpace: 'nowrap',
                      color: 'white',
                      fontSize: '26px',
                      fontWeight: 'bold',
                      letterSpacing: '0.5px',
                      textDecoration: 'underline'
                    }}>
                      Open the SPiR app for more details
                    </div>
                  </div>

                  {/* Icons Container */}
                  <div style={{
                    flex: 1,
                    padding: '18px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                    justifyContent: 'space-around'
                  }}>
                    {/* WAKE UP - 1 icon */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '10px'
                    }}>
                      <div style={{
                        backgroundColor: 'white',
                        borderRadius: '10px',
                        width: '64px',
                        height: '64px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Sunrise style={{ width: '40px', height: '40px', color: '#1a1a1a', strokeWidth: 2.5 }} />
                      </div>
                    </div>

                    {/* 1ST WIND - 11 icons */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '10px'
                    }}>
                      {[Activity, Dumbbell, Footprints, Droplets, Utensils, Headphones, Calendar, Coffee, Sun, Brain, Waves].map((Icon, i) => (
                        <div key={i} style={{
                          backgroundColor: 'white',
                          borderRadius: '10px',
                          width: '64px',
                          height: '64px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Icon style={{ width: '40px', height: '40px', color: '#1a1a1a', strokeWidth: 2.5 }} />
                        </div>
                      ))}
                    </div>

                    {/* MID DAY / 2ND WIND - 5 icons */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '10px'
                    }}>
                      {[CheckSquare, Clock, Ban, Droplets, Waves].map((Icon, i) => (
                        <div key={i} style={{
                          backgroundColor: 'white',
                          borderRadius: '10px',
                          width: '64px',
                          height: '64px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Icon style={{ width: '40px', height: '40px', color: '#1a1a1a', strokeWidth: 2.5 }} />
                        </div>
                      ))}
                    </div>

                    {/* UNWIND - 4 icons */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '10px'
                    }}>
                      {[Footprints, Activity, Droplets, Bed].map((Icon, i) => (
                        <div key={i} style={{
                          backgroundColor: 'white',
                          borderRadius: '10px',
                          width: '64px',
                          height: '64px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Icon style={{ width: '40px', height: '40px', color: '#1a1a1a', strokeWidth: 2.5 }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Protocol Strip */}
                <div style={{
                  width: '48px',
                  backgroundColor: '#E8793D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    transform: 'rotate(90deg)',
                    whiteSpace: 'nowrap',
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    letterSpacing: '1.5px'
                  }}>
                    LOADOUT / PROTOCOL
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button
              onClick={handleGenerate}
              disabled={!userName.trim() || isGenerating}
              className="flex-1"
            >
              {isGenerating ? (
                'Generating...'
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Generate & Download Loadout
                </>
              )}
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
