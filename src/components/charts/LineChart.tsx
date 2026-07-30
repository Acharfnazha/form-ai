import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

interface LineChartProps {
  values: number[];
  width?: number;
  height?: number;
  color: string;
  fillColor?: string;
}

// Minimal, dependency-light chart — no external chart library, keeps Expo Go bundle lean.
export function LineChart({ values, width = 280, height = 100, color }: LineChartProps) {
  if (values.length < 2) return <View style={{ width, height }} />;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = width / (values.length - 1);

  const points = values.map((v, i) => {
    const x = i * stepX;
    const y = height - ((v - min) / range) * (height - 12) - 6;
    return { x, y };
  });

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <Svg width={width} height={height}>
      <Line x1={0} y1={height - 1} x2={width} y2={height - 1} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
      <Path d={path} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <Circle key={i} cx={p.x} cy={p.y} r={i === points.length - 1 ? 4 : 2.5} fill={color} opacity={i === points.length - 1 ? 1 : 0.5} />
      ))}
    </Svg>
  );
}
