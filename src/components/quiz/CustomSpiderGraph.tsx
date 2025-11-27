import React, { useMemo, useId } from 'react';
import { SpiderGraphResults } from '@/types/quiz';

interface CustomSpiderGraphProps {
  data: SpiderGraphResults & Partial<Record<'movement'|'nutritionIO', number>>;
  className?: string;
}

// Coerce to 0–100 and kill NaN/undefined
const toPct = (v: unknown) => {
  const n = Number(v);
  const safe = Number.isFinite(n) ? n : 0;
  return Math.max(0, Math.min(100, safe));
};

const METRICS = [
  { key: 'routinePlanning',  label: 'PLANNING' },       // Top
  { key: 'routineExecution', label: 'EXECUTION' },      // Top-right
  { key: 'sleepQuantity',    label: 'SLEEP' },          // Far right
  { key: 'sleepQuality',     label: 'RECOVERY' },       // Bottom-right
  { key: 'constantMovement', label: 'MOVEMENT' },       // Bottom
  { key: 'fitnessLevel',     label: 'FITNESS' },        // Bottom-left
  { key: 'nutritionQuality', label: 'NUTRITION' },      // Far left
  { key: 'nutritionIQ',      label: 'FOOD IQ' },        // Top-left
] as const;

const CustomSpiderGraph: React.FC<CustomSpiderGraphProps> = ({ data, className = '' }) => {
  const gradId = useId();
console.log(data);
  // Bigger canvas so labels don’t collide with the web
  const width = 320;
  const height = 280;
  const centerX = width / 2;   // 160
  const centerY = height / 2;  // 140

  // Smaller web + farther labels
  const radius = 88;        // web radius
  const labelRadius = 128;  // label distance

  const sides = METRICS.length;

  const values = useMemo(() => METRICS.map(m => toPct((data as any)[m.key])), [data]);

  const polar = (r: number, i: number) => {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2; // start at top, clockwise
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
      angle,
    };
  };

  const dataPoints = values.map((v, i) => {
    const p = polar((v / 100) * radius, i);
    return { ...p, value: v, label: METRICS[i].label };
  });

  const dataPath = `M ${dataPoints.map(p => `${p.x},${p.y}`).join(' L ')} Z`;

  const gridLevels = [20, 40, 60, 80, 100];

  const grids = gridLevels.map(level => {
    const r = (level / 100) * radius;
    const pts = Array.from({ length: sides }, (_, i) => polar(r, i));
    return { level, path: `M ${pts.map(p => `${p.x},${p.y}`).join(' L ')} Z` };
  });

  const rings = gridLevels.slice(0, -1).map((level, i) => {
    const innerR = (level / 100) * radius;
    const outerR = (gridLevels[i + 1] / 100) * radius;
    const innerPts = Array.from({ length: sides }, (_, j) => polar(innerR, j));
    const outerPts = Array.from({ length: sides }, (_, j) => polar(outerR, j));
    return {
      path: `M ${outerPts.map(p => `${p.x},${p.y}`).join(' L ')} Z M ${innerPts.map(p => `${p.x},${p.y}`).join(' L ')} Z`,
      opacity: 0.07 + i * 0.035,
    };
  });

  const axes = Array.from({ length: sides }, (_, i) => {
    const end = polar(radius, i);
    const lab = polar(labelRadius, i);
    return {
      x: end.x, y: end.y,
      labelX: lab.x, labelY: lab.y,
      label: METRICS[i].label,
    };
  });

  return (
    <div className={`w-full h-full ${className}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
        {/* Shaded rings */}
        {rings.map((a, i) => (
          <path key={`ring-${i}`} d={a.path} fill={`rgba(139, 95, 191, ${a.opacity + 0.08})`} fillRule="evenodd" />
        ))}

        {/* Grid polygons */}
        {grids.map(g => (
          <path key={`grid-${g.level}`} d={g.path} fill="none" stroke="rgba(216, 180, 254, 0.45)" strokeWidth={1} />
        ))}

        {/* Axes */}
        {axes.map((a, i) => (
          <line key={`axis-${i}`} x1={centerX} y1={centerY} x2={a.x} y2={a.y} stroke="rgba(216, 180, 254, 0.35)" strokeWidth={1} />
        ))}

        {/* Data gradient */}
        <defs>
          <radialGradient id={`dataGradient-${gradId}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%"  stopColor="rgba(0, 245, 255, 0.70)" />
            <stop offset="70%" stopColor="rgba(0, 150, 255, 0.45)" />
            <stop offset="100%" stopColor="rgba(0, 100, 200, 0.25)" />
          </radialGradient>
        </defs>

        {/* Data shape */}
        <path d={dataPath} fill={`url(#dataGradient-${gradId})`} stroke="#00f5ff" strokeWidth={2} />

        {/* Data points */}
        {dataPoints.map((p, i) => (
          <circle key={`pt-${i}`} cx={p.x} cy={p.y} r={3} fill="#00f5ff" stroke="#ffffff" strokeWidth={2} />
        ))}

        {/* Labels: smaller, clearer, further out */}
        {axes.map((a, i) => (
          <text
            key={`label-${i}`}
            x={a.labelX}
            y={a.labelY}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={11}            // smaller
            fontWeight={700}
            className="font-sans uppercase tracking-wider"
            fill="rgba(216,180,254,0.95)"
            stroke="rgba(20, 10, 35, 0.6)"  // darker outline for contrast
            strokeWidth={1}
          >
            {a.label}
          </text>
        ))}
      </svg>
    </div>
  );
};

export default CustomSpiderGraph;
