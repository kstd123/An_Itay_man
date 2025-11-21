import React from 'react';
import { View, Image } from 'react-native';
import Matter from 'matter-js';
import { COLLISION_CATEGORIES, GAME_SETTINGS, COLORS, SkillType } from '../utils/constants';
import { SPRITES } from '../utils/assets';

const SkillOrbRenderer = (props: any) => {
  const { body, type } = props;
  const { position } = body;
  const size = GAME_SETTINGS.SKILL_SIZE * 1.5; // Make visual slightly larger than hitbox for visibility
  
  const x = position.x - size / 2;
  const y = position.y - size / 2;

  let sprite = SPRITES.ITEMS.SKILL_SHOCKWAVE;

  if (type === SkillType.NUKE) {
      sprite = SPRITES.ITEMS.SKILL_NUKE;
  } else if (type === SkillType.FREEZE) {
      sprite = SPRITES.ITEMS.SKILL_FREEZE;
  }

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
            source={{ uri: sprite }} 
            style={{ width: '100%', height: '100%' }}
            resizeMode="contain"
        />
    </View>
  );
};

export const createSkillOrb = (world: Matter.World, pos: { x: number, y: number }, id: string) => {
  const types = [SkillType.SHOCKWAVE, SkillType.SHOCKWAVE, SkillType.NUKE, SkillType.FREEZE];
  const type = types[Math.floor(Math.random() * types.length)];

  const body = Matter.Bodies.circle(pos.x, pos.y, GAME_SETTINGS.SKILL_SIZE / 2, {
    label: 'Skill',
    isSensor: true,
    collisionFilter: {
      category: COLLISION_CATEGORIES.SKILL,
      mask: COLLISION_CATEGORIES.PLAYER,
    },
  });

  Matter.World.add(world, body);

  return {
    body,
    size: [GAME_SETTINGS.SKILL_SIZE, GAME_SETTINGS.SKILL_SIZE],
    type,
    renderer: SkillOrbRenderer,
    id,
  };
};

export default SkillOrbRenderer;
