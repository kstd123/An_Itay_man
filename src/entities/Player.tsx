import React from 'react';
import { View, Image } from 'react-native';
import Matter from 'matter-js';
import { WINDOW_WIDTH, WINDOW_HEIGHT, COLLISION_CATEGORIES, COLORS, GAME_CONFIG } from '../utils/constants';
import { SPRITES } from '../utils/assets';

const PLAYER_SIZE = GAME_CONFIG.PLAYER_SIZE;

const PlayerRenderer = (props: any) => {
  const { body, health, maxHealth } = props;

  if (!body || !body.position) {
    console.warn('PlayerRenderer: body or position is missing', props);
    return null;
  }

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
        zIndex: 100, // Ensure player is on top
      }}
    >
      <Image
        source={SPRITES.PLAYER.IDLE}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
        onError={(error) => {
          console.error('Player image load error:', error);
        }}
      />

      {/* Debug Hitbox - Enable to see player position */}
      <View className="absolute w-full h-full border-2 border-green-500 rounded-full opacity-50" />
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
    frictionAir: GAME_CONFIG.PLAYER_AIR_FRICTION,
    friction: GAME_CONFIG.PLAYER_GROUND_FRICTION,
    restitution: GAME_CONFIG.PLAYER_RESTITUTION,
  });

  Matter.World.add(world, body);

  return {
    body,
    size: [PLAYER_SIZE, PLAYER_SIZE],
    health: 100,
    maxHealth: 100,
    isOnGround: false, // Track if player is on ground for jumping
    canJump: true,
    renderer: PlayerRenderer,
  };
};

export default PlayerRenderer;
