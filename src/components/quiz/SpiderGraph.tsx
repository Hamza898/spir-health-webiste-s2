import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { SpiderGraphResults } from '@/types/quiz';

interface SpiderGraphProps {
  data: SpiderGraphResults;
  className?: string;
}

const SpiderGraph: React.FC<SpiderGraphProps> = ({ data, className = '' }) => {
  console.log('🎯 SpiderGraph rendering with data:', data);
  
  const chartData = [
    {
      dimension: 'Planning',
      value: data.routinePlanning,
      fullMark: 100,
    },
    {
      dimension: 'Execution',
      value: data.routineExecution,
      fullMark: 100,
    },
    {
      dimension: 'Sleep',
      value: data.sleepQuality,
      fullMark: 100,
    },
    {
      dimension: 'Fitness',
      value: data.fitnessLevel,
      fullMark: 100,
    },
    {
      dimension: 'Nutrition',
      value: data.nutritionQuality,
      fullMark: 100,
    },
    {
      dimension: 'Movement',
      value: data.constantMovement,
      fullMark: 100,
    },
    {
      dimension: 'Nutrition IQ',
      value: data.nutritionIQ,
      fullMark: 100,
    },
  ];

  return (
    <div className={`w-full h-full ${className}`}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
          <PolarGrid 
            gridType="polygon"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth={1}
          />
          <PolarAngleAxis 
            dataKey="dimension" 
            tick={false}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 100]} 
            tick={false}
            axisLine={false}
          />
          <Radar
            name="Performance"
            dataKey="value"
            stroke="#8B5FBF"
            fill="rgba(139, 95, 191, 0.4)"
            strokeWidth={2}
            fillOpacity={0.4}
            dot={false}
            isAnimationActive={false}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpiderGraph;