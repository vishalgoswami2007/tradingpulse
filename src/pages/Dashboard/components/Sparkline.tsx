// src/pages/Dashboard/components/Sparkline.tsx

import { motion } from "framer-motion";

interface SparklineProps {
  data: string; // SVG path
  isPositive: boolean;
  width?: number;
  height?: number;
}

export function Sparkline({ data, isPositive, width = 100, height = 32 }: SparklineProps) {
  const color = isPositive ? "#10b981" : "#f43f5e";
  const gradientId = `sparkline-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${data} L${width},${height} L0,${height} Z`} fill={`url(#${gradientId})`} />
      <motion.path
        d={data}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </svg>
  );
}