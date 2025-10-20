import React from 'react';
import { SpiderGraphResults } from '@/types/quiz';

interface CustomSpiderGraphProps {
  data: SpiderGraphResults;
  className?: string;
}

const CustomSpiderGraph: React.FC<CustomSpiderGraphProps> = ({ data, className = '' }) => {
  // Generate unique ID for gradients to avoid conflicts
  const uniqueId = Math.random().toString(36).substr(2, 9);
  
  const values = [
    data.routinePlanning,
    data.routineExecution, 
    data.sleepQuality,
    data.fitnessLevel,
    data.nutrition,
    data.flowState
  ];
  
  const labels = ['PLANNING', 'EXECUTION', 'SLEEP', 'FITNESS', 'NUTRITION', 'FLOW'];
  
  const centerX = 110;
  const centerY = 110;
  const radius = 70; // Reduced to make room for labels
  const labelRadius = 95; // Distance for labels
  const numberOfSides = 6;
  
  // Generate points for the pentagon/hexagon based on data values
  const dataPoints = values.map((value, index) => {
    const angle = (index * 2 * Math.PI) / numberOfSides - Math.PI / 2; // Start from top
    const pointRadius = (value / 100) * radius;
    const x = centerX + pointRadius * Math.cos(angle);
    const y = centerY + pointRadius * Math.sin(angle);
    return { x, y, value, label: labels[index] };
  });
  
  // Generate grid lines (circles)
  const gridLevels = [20, 40, 60, 80, 100];
  
  // Generate axis lines and label positions
  const axisLines = Array.from({ length: numberOfSides }, (_, index) => {
    const angle = (index * 2 * Math.PI) / numberOfSides - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    const labelX = centerX + labelRadius * Math.cos(angle);
    const labelY = centerY + labelRadius * Math.sin(angle);
    return { x, y, labelX, labelY, angle, label: labels[index] };
  });
  
  // Create path for the data shape
  const dataPath = `M ${dataPoints.map(p => `${p.x},${p.y}`).join(' L ')} Z`;
  
  // Generate hexagonal grid polygons
  const hexagonalGrids = gridLevels.map(level => {
    const gridRadius = (level / 100) * radius;
    const points = Array.from({ length: numberOfSides }, (_, index) => {
      const angle = (index * 2 * Math.PI) / numberOfSides - Math.PI / 2;
      const x = centerX + gridRadius * Math.cos(angle);
      const y = centerY + gridRadius * Math.sin(angle);
      return `${x},${y}`;
    });
    return {
      path: `M ${points.join(' L ')} Z`,
      level
    };
  });

  // Generate filled hexagonal areas between grid levels for shading
  const hexagonalAreas = [];
  for (let i = 0; i < gridLevels.length - 1; i++) {
    const innerRadius = (gridLevels[i] / 100) * radius;
    const outerRadius = (gridLevels[i + 1] / 100) * radius;
    
    const innerPoints = Array.from({ length: numberOfSides }, (_, index) => {
      const angle = (index * 2 * Math.PI) / numberOfSides - Math.PI / 2;
      const x = centerX + innerRadius * Math.cos(angle);
      const y = centerY + innerRadius * Math.sin(angle);
      return `${x},${y}`;
    });
    
    const outerPoints = Array.from({ length: numberOfSides }, (_, index) => {
      const angle = (index * 2 * Math.PI) / numberOfSides - Math.PI / 2;
      const x = centerX + outerRadius * Math.cos(angle);
      const y = centerY + outerRadius * Math.sin(angle);
      return `${x},${y}`;
    });
    
    const areaPath = `M ${outerPoints.join(' L ')} Z M ${innerPoints.join(' L ')} Z`;
    const opacity = 0.08 + (i * 0.04); // Progressive opacity for depth
    hexagonalAreas.push({ path: areaPath, opacity });
  }
  
  
  return (
    <div className={`w-full h-full ${className}`}>
      <svg viewBox="0 0 220 220" className="w-full h-full">
        {/* Hexagonal shaded areas between grid levels */}
        {hexagonalAreas.map((area, index) => (
          <path
            key={`area-${index}`}
            d={area.path}
            fill={`rgba(139, 95, 191, ${area.opacity + 0.1})`}
            fillRule="evenodd"
          />
        ))}
        
        {/* Hexagonal grid lines with purple tint */}
        {hexagonalGrids.map((grid, index) => (
          <path
            key={`grid-${grid.level}`}
            d={grid.path}
            fill="none"
            stroke="rgba(216, 180, 254, 0.5)"
            strokeWidth="1"
          />
        ))}
        
        {/* Axis lines with purple tint */}
        {axisLines.map((point, index) => (
          <line
            key={index}
            x1={centerX}
            y1={centerY}
            x2={point.x}
            y2={point.y}
            stroke="rgba(216, 180, 254, 0.4)"
            strokeWidth="1"
          />
        ))}
        
        {/* Data shape with blue gradient fill */}
        <defs>
          <radialGradient id={`dataGradient-${uniqueId}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 245, 255, 0.7)" />
            <stop offset="70%" stopColor="rgba(0, 150, 255, 0.5)" />
            <stop offset="100%" stopColor="rgba(0, 100, 200, 0.3)" />
          </radialGradient>
        </defs>
        
        <path
          d={dataPath}
          fill={`url(#dataGradient-${uniqueId})`}
          stroke="#00f5ff"
          strokeWidth="4"
          className="transition-all duration-1000 ease-in-out"
        />
        
        {/* Larger, more prominent data points */}
        {dataPoints.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="6"
            fill="#00f5ff"
            stroke="#fff"
            strokeWidth="2"
            className="transition-all duration-1000 ease-in-out"
          />
        ))}
        
        {/* Labels with MUCH larger text font as requested */}
        {axisLines.map((point, index) => (
          <text
            key={`label-${index}`}
            x={point.labelX}
            y={point.labelY}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(216, 180, 254, 0.98)"
            fontSize="12"
            fontWeight="600"
            className="font-sans uppercase tracking-wider"
            stroke="rgba(139, 92, 246, 0.6)"
            strokeWidth="1.2"
          >
            {point.label.split('\n').map((line, lineIndex) => (
              <tspan
                key={lineIndex}
                x={point.labelX}
                dy={lineIndex === 0 ? 0 : '18'}
              >
                {line}
              </tspan>
            ))}
          </text>
        ))}
      </svg>
    </div>
  );
};

export default CustomSpiderGraph;