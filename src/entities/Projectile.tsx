import React from 'react';
import { View, Image } from 'react-native';
import Matter from 'matter-js';
import { COLLISION_CATEGORIES, GAME_SETTINGS } from '../utils/constants';
import { SPRITES } from '../utils/assets';

const ProjectileRenderer = (props: any) => {
  const { body } = props;
  const { position } = body;
  const size = GAME_SETTINGS.PROJECTILE_SIZE * 1.5;
  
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
            source={{ uri: SPRITES.PROJECTILES.BULLET }} 
            style={{ width: '100%', height: '100%' }}
            resizeMode="contain"
        />
    </View>
  );
};

export const createProjectile = (world: Matter.World, pos: { x: number, y: number }, velocity: { x: number, y: number }) => {
  const body = Matter.Bodies.circle(pos.x, pos.y, GAME_SETTINGS.PROJECTILE_SIZE / 2, {
    label: 'Projectile',
    collisionFilter: {
      category: COLLISION_CATEGORIES.PROJECTILE,
      mask: COLLISION_CATEGORIES.ENEMY, 
    },
    frictionAir: 0,
    restitution: 0,
    isSensor: true,
  });

  Matter.Body.setVelocity(body, velocity);
  Matter.World.add(world, body);

  return {
    body,
    size: [GAME_SETTINGS.PROJECTILE_SIZE, GAME_SETTINGS.PROJECTILE_SIZE],
    renderer: ProjectileRenderer,
  };
};

export default ProjectileRenderer;
