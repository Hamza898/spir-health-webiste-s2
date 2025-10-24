import React, { useState, useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { ShoppingBasket, ShoppingCart } from "lucide-react";

interface TimeLeft {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface TimerProps {
  textAlign?: "left" | "center" | "right";
}

const Timer: React.FC<TimerProps> = ({ textAlign = "center" }) => {
  const isMobile = useIsMobile();

  const getNextSundayAt9PMUTC = (): Date => {
    const now = new Date();
    const currentDay = now.getUTCDay(); // Sunday is 0
    const daysUntilSunday = (7 - currentDay) % 7; // Calculate days until next Sunday
    const nextSunday = new Date(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + daysUntilSunday,
      21,
      0,
      0,
      0
    ); // Set to Sunday 9:00 PM UTC
    return nextSunday;
  };

  // Function to calculate time remaining
  const calculateTimeLeft = (targetDate: Date): TimeLeft => {
    const now = new Date();
    const total = targetDate.getTime() - now.getTime(); // Calculate the time difference in milliseconds
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((total % (1000 * 60)) / 1000);

    return { total, days, hours, minutes, seconds };
  };

  const [targetDate, setTargetDate] = useState<Date>(getNextSundayAt9PMUTC());
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    calculateTimeLeft(targetDate)
  );
  const timerRef = useRef<NodeJS.Timeout | null>(null); // We will store the timer ID in this ref

  useEffect(() => {
    // Only set the interval when the target date changes
    if (timerRef.current) {
      clearInterval(timerRef.current); // Clear previous interval if exists
    }

    const interval = setInterval(() => {
      const timeRemaining = calculateTimeLeft(targetDate);
      setTimeLeft(timeRemaining);

      if (timeRemaining.total <= 0) {
        // Reset the target date to the next Sunday 9:00 PM UTC
        const nextTarget = getNextSundayAt9PMUTC();
        setTargetDate(nextTarget);
      }
    }, 1000);

    timerRef.current = interval; // Store the interval ID

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current); // Cleanup the interval on component unmount
      }
    };
  }, [targetDate]); // Only trigger the effect when targetDate changes

  const getTextAlignClass = () => {
    switch (textAlign) {
      case "left":
        return "text-left";
      case "right":
        return "text-right";
      default:
        return "text-center";
    }
  };

  return (
    <div className={`${getTextAlignClass()} font-rubik font-normal leading-tight`}>
      {isMobile ? (
        <div className="flex flex-row items-center justify-between">
          <div className="text-sm">
            Next batch of Routine Analyses:
            <br />
            <span className="font-medium text-electric-blue">
              {timeLeft.days} days {timeLeft.hours} hrs {timeLeft.minutes} min{" "}
              {timeLeft.seconds} sec
            </span>
          </div>
          <button className="btn-blur flex items-center gap-2 w-fit text-xs px-4 py-3"><ShoppingBasket size={16}/> Order Now</button>
        </div>
      ) : (
        <div className="text-sm flex items-center gap-2">
          Next batch of Customized Loadout:
          <span className="font-medium text-electric-blue text-lg">
            {timeLeft.days} days {timeLeft.hours} hrs {timeLeft.minutes} min{" "}
            {timeLeft.seconds} sec
          </span>
          <button className=" btn-blur flex items-center gap-2 w-fit text-xs px-4 py-3"><ShoppingCart size={16}/> Order Now</button>
        </div>
      )}
    </div>
  );
};

export default Timer;
