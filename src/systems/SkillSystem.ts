import Matter from 'matter-js';
import { createSkillOrb } from '../entities/SkillOrb';
import { WINDOW_WIDTH, WINDOW_HEIGHT, GAME_SETTINGS } from '../utils/constants';

let frameCount = 0;
let skillIdCounter = 0;

const SkillSystem = (entities: any, { dispatch }: any) => {
  const engine = entities.physics.engine;

  // Spawning Logic
  frameCount++;
  if (frameCount % GAME_SETTINGS.SPAWN_RATE_SKILL === 0) {
    // Spawn randomly within screen bounds (with padding)
    const padding = 50;
    const x = Math.random() * (WINDOW_WIDTH - 2 * padding) + padding;
    const y = Math.random() * (WINDOW_HEIGHT - 2 * padding) + padding;

    const id = `skill_${skillIdCounter++}`;
    entities[id] = createSkillOrb(engine.world, { x, y }, id);
  }

  return entities;
};

export default SkillSystem;

