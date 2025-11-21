import { Dimensions } from 'react-native';

export const { width: WINDOW_WIDTH, height: WINDOW_HEIGHT } = Dimensions.get('window');

export const COLLISION_CATEGORIES = {
  PLAYER: 0x0001,
  ENEMY: 0x0002,
  SKILL: 0x0004,
  WALL: 0x0008,
  PROJECTILE: 0x0010,
};

export const COLORS = {
  PLAYER: '#00ff00', // Green
  ENEMY: '#ff0000', // Red
  SKILL: '#00ffff', // Cyan
  SKILL_NUKE: '#ffaa00', // Orange
  SKILL_FREEZE: '#0099ff', // Blue
  BACKGROUND: '#1a1a1a',
  PROJECTILE: '#ffff00', // Yellow
};

export const GAME_SETTINGS = {
  PLAYER_SIZE: 40,
  ENEMY_SIZE: 30,
  SKILL_SIZE: 20,
  PROJECTILE_SIZE: 10,
  
  ENEMY_SPEED: 1.5, 
  PLAYER_SPEED: 4.0,
  PROJECTILE_SPEED: 8.0,
  
  SPAWN_RATE_ENEMY: 60, // Frames
  SPAWN_RATE_SKILL: 180, // Frames
  FIRE_RATE: 48, // ~0.8s at 60fps
};

export enum SkillType {
  SHOCKWAVE = 'SHOCKWAVE',
  NUKE = 'NUKE',
  FREEZE = 'FREEZE',
}
