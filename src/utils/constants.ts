import { Dimensions } from 'react-native';

export const { width: WINDOW_WIDTH, height: WINDOW_HEIGHT } = Dimensions.get('window');

// ============================================
// GAME CONFIGURATION - All game parameters
// ============================================

export const GAME_CONFIG = {
  // ========== Screen & Layout ==========
  SAFE_MARGIN: 10, // Safe area margin from screen edges (px)
  WALL_THICKNESS: 20, // Thickness of boundary walls (px)
  PLAYER_START_OFFSET: 60, // Player starting position above bottom wall (px)

  // ========== Entity Sizes ==========
  PLAYER_SIZE: 40,
  ENEMY_SIZE: 30,
  SKILL_SIZE: 20,
  PROJECTILE_SIZE: 10,

  // ========== Movement & Physics ==========
  // Player Movement
  PLAYER_MOVE_SPEED: 4.0, // Horizontal movement speed
  PLAYER_JUMP_FORCE: 8.0, // Jump force (upward velocity) - reduced for less sensitivity
  PLAYER_DOWN_FORCE: 5.0, // Force when tilting down / pressing down - reduced
  PLAYER_FRICTION: 0.9, // Friction multiplier when not moving (0-1)
  PLAYER_AIR_FRICTION: 0.1, // Air resistance
  PLAYER_GROUND_FRICTION: 0.3, // Ground friction
  PLAYER_RESTITUTION: 0.2, // Bounciness (0-1)

  // Ground Detection
  GROUND_DETECTION_THRESHOLD: 5, // How close to ground to consider "on ground" (px)
  GROUND_DETECTION_VELOCITY_THRESHOLD: 1, // Max downward velocity to be considered on ground

  // Gravity
  GRAVITY_Y: 0.8, // Gravity strength (pulls down)

  // Velocity Limits
  MAX_FALL_SPEED: 15, // Maximum downward velocity
  MIN_UPWARD_VELOCITY: -2, // Minimum upward velocity when tilting up in air

  // Accelerometer/Tilt Settings
  TILT_DEAD_ZONE: 0.1, // Dead zone for tilt input (0-1)
  TILT_SENSITIVITY: 3.0, // Sensitivity multiplier for tilt
  TILT_UPWARD_FORCE_MULTIPLIER: 0.3, // Multiplier for upward force in air - reduced for less sensitivity

  // Joystick Settings
  JOYSTICK_JUMP_THRESHOLD: -0.3, // Y value threshold for jump (negative = up)
  JOYSTICK_DOWN_THRESHOLD: 0.3, // Y value threshold for down (positive = down)
  JOYSTICK_VERTICAL_SENSITIVITY: 0.4, // Vertical movement sensitivity multiplier for joystick (0-1)

  // ========== Enemy Settings ==========
  ENEMY_SPEED: 1.5,
  ENEMY_SPAWN_OFFSET: 50, // Spawn distance above screen (px)
  ENEMY_HEALTH: 20,

  // ========== Projectile Settings ==========
  PROJECTILE_SPEED: 15.0,
  PROJECTILE_CLEANUP_MARGIN: 200, // Extra margin before cleanup (px)
  PROJECTILE_KNOCKBACK_MULTIPLIER: 0.002, // Knockback force multiplier

  // ========== Skill Settings ==========
  SKILL_SHOCKWAVE_SIZE: 200,
  SKILL_EXPLOSION_SIZE: 400,
  SKILL_FREEZE_SIZE: 'fullscreen', // Uses screen width

  // ========== Timing (in frames at 60fps) ==========
  SPAWN_RATE_ENEMY: 60, // Enemy spawn interval (frames)
  SPAWN_RATE_SKILL: 180, // Skill orb spawn interval (frames)
  FIRE_RATE: 48, // Shooting interval (~0.8s at 60fps)

  // ========== Player Base Stats ==========
  BASE_SPEED: 10, // Base movement speed stat
  BASE_ATTACK: 10,
  BASE_DEFENSE: 5,
  BASE_HP: 100,

  // ========== Level Progression ==========
  INITIAL_XP: 0,
  INITIAL_MAX_XP: 100,
  XP_MULTIPLIER: 1.5, // XP requirement multiplier per level
  LEVEL_UP_ATK_BONUS: 2,
  LEVEL_UP_DEF_BONUS: 1,
  LEVEL_UP_HP_BONUS: 10,

  // ========== Game Rewards ==========
  SCORE_TO_XP_RATIO: 0.1, // 10% of score becomes XP
  SCORE_TO_GOLD_RATIO: 0.05, // 5% of score becomes gold
  ENEMY_KILL_SCORE: 5,
};

// Legacy export for backward compatibility
export const SAFE_MARGIN = GAME_CONFIG.SAFE_MARGIN;
export const GAME_SETTINGS = {
  PLAYER_SIZE: GAME_CONFIG.PLAYER_SIZE,
  ENEMY_SIZE: GAME_CONFIG.ENEMY_SIZE,
  SKILL_SIZE: GAME_CONFIG.SKILL_SIZE,
  PROJECTILE_SIZE: GAME_CONFIG.PROJECTILE_SIZE,
  ENEMY_SPEED: GAME_CONFIG.ENEMY_SPEED,
  PLAYER_SPEED: GAME_CONFIG.PLAYER_MOVE_SPEED,
  PROJECTILE_SPEED: GAME_CONFIG.PROJECTILE_SPEED,
  SPAWN_RATE_ENEMY: GAME_CONFIG.SPAWN_RATE_ENEMY,
  SPAWN_RATE_SKILL: GAME_CONFIG.SPAWN_RATE_SKILL,
  FIRE_RATE: GAME_CONFIG.FIRE_RATE,
};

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

export enum SkillType {
  SHOCKWAVE = 'SHOCKWAVE',
  NUKE = 'NUKE',
  FREEZE = 'FREEZE',
}
