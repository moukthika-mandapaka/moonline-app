import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

interface Star { x: number; y: number; size: number; opacity: Animated.Value; duration: number; }

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2 + 0.5,
    opacity: new Animated.Value(Math.random() * 0.6 + 0.1),
    duration: Math.random() * 3000 + 2000,
  }));
}

const STARS = generateStars(80);

export function StarField() {
  const animsRef = useRef<Animated.CompositeAnimation[]>([]);
  useEffect(() => {
    STARS.forEach((star) => {
      const anim = Animated.loop(
        Animated.sequence([
          Animated.timing(star.opacity, { toValue: Math.random() * 0.9 + 0.1, duration: star.duration, useNativeDriver: true }),
          Animated.timing(star.opacity, { toValue: Math.random() * 0.3, duration: star.duration, useNativeDriver: true }),
        ])
      );
      anim.start();
      animsRef.current.push(anim);
    });
    return () => { animsRef.current.forEach((a) => a.stop()); };
  }, []);
  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      {STARS.map((star, i) => (
        <Animated.View key={i} style={[styles.star, { left: star.x, top: star.y, width: star.size, height: star.size, borderRadius: star.size / 2, opacity: star.opacity }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ star: { position: 'absolute', backgroundColor: '#E8D5B0' } });
