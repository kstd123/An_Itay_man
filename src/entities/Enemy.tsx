import React from 'react';
import { View, Image } from 'react-native';
import Matter from 'matter-js';
import { COLLISION_CATEGORIES, GAME_SETTINGS } from '../utils/constants';
import { SPRITES } from '../utils/assets';

const EnemyRenderer = (props: any) => {
  const { body } = props;
  const { position } = body;
  const size = GAME_SETTINGS.ENEMY_SIZE;
  
  const x = position.x - size / 2;
  const y = position.y - size / 2;

  return (
    <View
      className="absolute"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
      }}
    >
        <Image 
            source={{ uri: SPRITES.ENEMIES.BASIC }} 
            style={{ width: '100%', height: '100%' }}
            resizeMode="contain"
        />
    </View>
  );
};

export const createEnemy = (world: Matter.World, pos: { x: number, y: number }, id: string) => {
  const body = Matter.Bodies.circle(pos.x, pos.y, GAME_SETTINGS.ENEMY_SIZE / 2, {
    label: 'Enemy',
    collisionFilter: {
      category: COLLISION_CATEGORIES.ENEMY,
      mask: COLLISION_CATEGORIES.PLAYER | COLLISION_CATEGORIES.ENEMY | COLLISION_CATEGORIES.SKILL | COLLISION_CATEGORIES.PROJECTILE,
    },
    frictionAir: 0.05,
  });

  Matter.World.add(world, body);

  return {
    body,
    size: [GAME_SETTINGS.ENEMY_SIZE, GAME_SETTINGS.ENEMY_SIZE],
    health: 20,
    renderer: EnemyRenderer,
    id, 
  };
};

export default EnemyRenderer;
