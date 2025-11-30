import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { PanGestureHandler, PanGestureHandlerGestureEvent, PinchGestureHandler, PinchGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import Svg, { Circle, ClipPath, Defs, G, LinearGradient, Path, Rect, Stop, Text as SvgText } from 'react-native-svg';

export interface WeightPoint { week: number; weightKg: number }
export interface Anomaly { week: number; actual: number; expected: number; deviationPct: number; type: 'drop' | 'gain' }

interface Props {
  data: WeightPoint[];
  anomalies: Anomaly[];
  style?: any;
  height?: number;
  padding?: number;
  onScaleChange?: (scale: number) => void;
  onOffsetChange?: (offset: number) => void;
}

// Simple expected value interpolation for overlay trend line (same logic as parent)
function computeExpected(data: WeightPoint[]) {
  const first = data[0];
  const last = data[data.length - 1];
  const slope = (last.weightKg - first.weightKg) / (last.week - first.week);
  return (week: number) => first.weightKg + slope * (week - first.week);
}

export const WeightGrowthChart: React.FC<Props> = ({ data, anomalies, style, height = 180, padding = 12, onScaleChange, onOffsetChange }) => {
  const [scale, setScale] = useState(1); // zoom horizontal
  const [offsetX, setOffsetX] = useState(0); // décalage horizontal dans la zone intérieure
  const pinchBaseScale = useRef(1);

  const minWeek = data[0].week;
  const maxWeek = data[data.length - 1].week;
  const minWeight = Math.min(...data.map(d => d.weightKg), 0.05);
  const maxWeight = Math.max(...data.map(d => d.weightKg));
  const expectedFn = useMemo(() => computeExpected(data), [data]);

  const chartWidth = 320; // largeur fixe du viewport
  const innerWidth = chartWidth - padding * 2; // largeur visible de la zone interne
  const innerHeight = height - padding * 2;
  const scaledInnerWidth = innerWidth * scale; // largeur totale logique après zoom

  // Gestures
  const onPinchGesture = (e: PinchGestureHandlerGestureEvent) => {
    const gestureScale = e.nativeEvent.scale;
    // Base scale enregistrée au début du geste (state après dernier pinch terminé)
    if (e.nativeEvent.state === 2 /* BEGAN */) {
      pinchBaseScale.current = scale;
    }
    const newScaleRaw = pinchBaseScale.current * gestureScale;
    const newScale = Math.min(3, Math.max(1, newScaleRaw));
    let newOffset = offsetX;
    const maxNegative = -(innerWidth * newScale - innerWidth);
    if (newOffset < maxNegative) newOffset = maxNegative;
    if (newOffset > 0) newOffset = 0;
    setScale(newScale);
    setOffsetX(newOffset);
    onScaleChange?.(newScale);
    onOffsetChange?.(newOffset);
  };
  const onPanGesture = (e: PanGestureHandlerGestureEvent) => {
    const translationX = offsetX + e.nativeEvent.translationX;
    const maxNegative = -(scaledInnerWidth - innerWidth);
    const clamped = Math.max(maxNegative, Math.min(0, translationX));
    setOffsetX(clamped);
    onOffsetChange?.(clamped);
  };

  // Coordinate helpers
  const xForWeek = (week: number) => {
    const t = (week - minWeek) / (maxWeek - minWeek);
    // Application du zoom + décalage dans la zone interne
    return padding + (t * scaledInnerWidth + offsetX);
  };
  const yForWeight = (w: number) => {
    const t = (w - minWeight) / (maxWeight - minWeight);
    return height - padding - t * innerHeight; // invert
  };

  // Path for actual data
  const linePath = useMemo(() => {
    return data.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xForWeek(pt.week)} ${yForWeight(pt.weightKg)}`).join(' ');
  }, [data, minWeek, maxWeek, minWeight, maxWeight, scale, offsetX]);

  // Path for expected trend
  const expectedPath = useMemo(() => {
    return data.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xForWeek(pt.week)} ${yForWeight(expectedFn(pt.week))}`).join(' ');
  }, [data, expectedFn, scale, offsetX]);

  // Area under line
  const areaPath = useMemo(() => {
    if (!data.length) return '';
    const first = data[0];
    const last = data[data.length - 1];
    const base = `L ${xForWeek(last.week)} ${yForWeight(minWeight)} L ${xForWeek(first.week)} ${yForWeight(minWeight)} Z`;
    return linePath + ' ' + base;
  }, [linePath, data, minWeight]);

  return (
    <View style={[{ height, width: chartWidth }, style]}>
      <PinchGestureHandler onGestureEvent={onPinchGesture}>
        <View style={{ flex: 1 }}>
          <PanGestureHandler onGestureEvent={onPanGesture}>
            <View style={{ flex: 1 }}>
              <Svg width={chartWidth} height={height}>
                <Defs>
                  <LinearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0%" stopColor="#4cae4f" stopOpacity={0.25} />
                    <Stop offset="100%" stopColor="#4cae4f" stopOpacity={0} />
                  </LinearGradient>
                  <ClipPath id="clip">
                    <Rect x={0} y={0} width={chartWidth} height={height} />
                  </ClipPath>
                </Defs>
                {/* Grille + labels Y */}
                {[0,0.25,0.5,0.75,1].map(r => {
                  const weightValue = (minWeight + (1 - r) * (maxWeight - minWeight));
                  const y = padding + r*innerHeight;
                  return (
                    <G key={r}>
                      <Path d={`M ${padding} ${y} L ${chartWidth-padding} ${y}`} stroke="#e2e8f0" strokeDasharray="3 4" strokeWidth={1} />
                      <SvgText x={4} y={y + 4} fontSize={10} fill="#64748b">{weightValue.toFixed(2)}kg</SvgText>
                    </G>
                  );
                })}
                {/* Contenu zoomé (clippé) */}
                <G clipPath="url(#clip)">
                  <Path d={expectedPath} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
                  <Path d={areaPath} fill="url(#areaGradient)" />
                  <Path d={linePath} stroke="#4cae4f" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  {data.map(pt => {
                    const anomaly = anomalies.find(a => a.week === pt.week);
                    const x = xForWeek(pt.week);
                    const y = yForWeight(pt.weightKg);
                    const labelY = y - 10;
                    if (anomaly) {
                      const color = anomaly.type === 'drop' ? '#FF9800' : '#64B5F6';
                      return (
                        <React.Fragment key={pt.week}>
                          <Circle cx={x} cy={y} r={12} fill={color} opacity={0.22} />
                          <Circle cx={x} cy={y} r={6} fill={color} stroke="#fff" strokeWidth={2} />
                          <SvgText x={x} y={labelY} fontSize={10} fill={color} textAnchor="middle">{pt.weightKg.toFixed(2)}</SvgText>
                        </React.Fragment>
                      );
                    }
                    return (
                      <React.Fragment key={pt.week}>
                        <Circle cx={x} cy={y} r={5} fill="#4cae4f" stroke="#fff" strokeWidth={2} />
                        <SvgText x={x} y={labelY} fontSize={10} fill="#4cae4f" textAnchor="middle">{pt.weightKg.toFixed(2)}</SvgText>
                      </React.Fragment>
                    );
                  })}
                </G>
              </Svg>
            </View>
          </PanGestureHandler>
        </View>
      </PinchGestureHandler>
    </View>
  );
};

const styles = StyleSheet.create({});

export default WeightGrowthChart;
