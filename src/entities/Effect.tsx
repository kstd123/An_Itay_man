import React from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { GAME_CONFIG, WINDOW_WIDTH } from '../utils/constants';

// Simple transient effect
const EffectRenderer = (props: any) => {
  const { position, type, duration } = props;
  
  // We can use Reanimated for simple entry/exit animations
  // But for GameEngine loops, it might be better to just render based on frame or time.
  // Let's stick to Reanimated for "one-off" effects like this.
  
  let style = {};
  let color = 'white';
  let size = 50;

  if (type === 'shockwave') {
      color = 'cyan';
      size = GAME_CONFIG.SKILL_SHOCKWAVE_SIZE;
  } else if (type === 'explosion') {
      color = 'orange';
      size = GAME_CONFIG.SKILL_EXPLOSION_SIZE;
  } else if (type === 'freeze') {
      color = '#0099ff';
      size = typeof GAME_CONFIG.SKILL_FREEZE_SIZE === 'string' ? WINDOW_WIDTH : GAME_CONFIG.SKILL_FREEZE_SIZE;
  }

  const x = position.x - size / 2;
  const y = position.y - size / 2;
  
  // Using key as id ensures re-mount
  return (
    <Animated.View
      entering={ZoomIn.duration(200)}
      exiting={FadeOut.duration(300)}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        opacity: 0.5,
        zIndex: 10,
      }}
    />
  );
};

export const createEffect = (pos: { x: number, y: number }, type: string, duration: number = 500) => {
  return {
    position: pos,
    type,
    duration,
    createdAt: Date.now(),
    renderer: EffectRenderer,
  };
};

export default EffectRenderer;

