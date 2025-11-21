// Centralized Asset Registry
// In a real production app, you would import local files:
// export const IMAGES = {
//   PLAYER: {
//     IDLE: require('../assets/sprites/player/idle.png'),
//   },
//   ...
// };

// For this prototype, we use remote URLs to ensure the app runs immediately without missing local assets.
// You can replace these string URLs with `require('../../assets/sprites/...')` once you have the files.

export const SPRITES = {
  PLAYER: {
    IDLE: 'https://img.icons8.com/3d-fluency/94/military-officer.png', // Italian Veteran vibe
  },
  ENEMIES: {
    BASIC: 'https://img.icons8.com/3d-fluency/94/ghost.png',
    ELITE: 'https://img.icons8.com/3d-fluency/94/skull.png',
  },
  ITEMS: {
    SKILL_SHOCKWAVE: 'https://img.icons8.com/fluency/96/lightning-bolt.png',
    SKILL_NUKE: 'https://img.icons8.com/fluency/96/nuclear-explosion.png',
    SKILL_FREEZE: 'https://img.icons8.com/fluency/96/snowflake.png',
  },
  PROJECTILES: {
    BULLET: 'https://img.icons8.com/fluency/48/bullet.png',
  },
  VFX: {
    EXPLOSION: 'https://img.icons8.com/fluency/96/explosion.png',
  }
};

