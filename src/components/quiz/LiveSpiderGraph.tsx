import React from 'react';
import SpiderGraph from './SpiderGraph';
import CustomSpiderGraph from './CustomSpiderGraph';
import { SpiderGraphResults } from '@/types/quiz';
import { Card } from '@/components/ui/card';

interface LiveSpiderGraphProps {
  data: SpiderGraphResults;
  currentQuestion: number;
  totalQuestions: number;
}

const LiveSpiderGraph: React.FC<LiveSpiderGraphProps> = ({ 
  data,
  currentQuestion
}) => {
  return (
    <div className="w-full">
      {/* VERY LARGE Spider Graph - Make it VERY visible as requested */}
      <div className="h-80 sm:h-96 md:h-[28rem] lg:h-[32rem] w-full">
        <CustomSpiderGraph 
          data={data} 
        />
      </div>
    </div>
  );
};

export default LiveSpiderGraph;