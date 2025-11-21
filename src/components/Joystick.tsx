import React, { useRef } from 'react';
import { View, PanResponder, Animated } from 'react-native';
import { joystickSignal } from '../signals/joystick';

const RADIUS = 50;
const HANDLE_RADIUS = 20;

const Joystick = () => {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        joystickSignal.active = true;
        pan.setOffset({
          x: pan.x._value,
          y: pan.y._value
        });
      },
      onPanResponderMove: (_, gestureState) => {
        // Calculate distance and angle
        const dx = gestureState.dx;
        const dy = gestureState.dy;
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(Math.sqrt(dx * dx + dy * dy), RADIUS);
        
        // Constrain handle within radius
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        pan.x.setValue(x);
        pan.y.setValue(y);

        // Normalize vector for game signal (-1 to 1)
        joystickSignal.vector = {
          x: x / RADIUS,
          y: y / RADIUS
        };
      },
      onPanResponderRelease: () => {
        joystickSignal.active = false;
        joystickSignal.vector = { x: 0, y: 0 };
        pan.flattenOffset(); // Merges offset into base value
        
        // Spring back to center
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  return (
    <View className="absolute bottom-10 left-10 w-[100px] h-[100px] justify-center items-center">
        {/* Base */}
      <View className="absolute w-full h-full rounded-full bg-gray-800 opacity-50" />
      
      {/* Handle */}
      <Animated.View
        {...panResponder.panHandlers}
        style={{
          transform: pan.getTranslateTransform(),
        }}
        className="w-10 h-10 rounded-full bg-white opacity-80"
      />
    </View>
  );
};

export default Joystick;

