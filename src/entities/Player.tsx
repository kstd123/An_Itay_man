import React from 'react';
import { View, Image } from 'react-native';
import Matter from 'matter-js';
import { WINDOW_WIDTH, WINDOW_HEIGHT, COLLISION_CATEGORIES, COLORS } from '../utils/constants';
import { SPRITES } from '../utils/assets';

const PLAYER_SIZE = 40;

const PlayerRenderer = (props: any) => {
  const { body, health, maxHealth } = props;
  const { position } = body;

  const x = position.x - PLAYER_SIZE / 2;
  const y = position.y - PLAYER_SIZE / 2;

  // Calculate opacity based on invulnerability (blinking effect)
  const opacity = 1;

  return (
    <View
      className="absolute"
      style={{
        left: x,
        top: y,
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        opacity,
      }}
    >
      <Image
        source={{ uri: SPRITES.PLAYER.IDLE }}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
      />

      {/* Debug Hitbox (Optional) */}
      {/* <View className="absolute w-full h-full border border-green-500 rounded-full opacity-30" /> */}
    </View>
  );
};

export const createPlayer = (world: Matter.World, pos: { x: number, y: number }) => {
  const body = Matter.Bodies.circle(pos.x, pos.y, PLAYER_SIZE / 2, {
    label: 'Player',
    collisionFilter: {
      category: COLLISION_CATEGORIES.PLAYER,
      mask: COLLISION_CATEGORIES.ENEMY | COLLISION_CATEGORIES.WALL | COLLISION_CATEGORIES.SKILL,
    },
    frictionAir: 0.05,
  });

  Matter.World.add(world, body);

  return {
    body,
    size: [PLAYER_SIZE, PLAYER_SIZE],
    health: 100,
    maxHealth: 100,
    renderer: PlayerRenderer,
  };
};

export default PlayerRenderer;
