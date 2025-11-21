import Matter from 'matter-js';
import { Dimensions } from 'react-native';
import { createEnemy } from '../entities/Enemy';
import { GAME_SETTINGS, GAME_CONFIG } from '../utils/constants';

let frameCount = 0;
let enemyIdCounter = 0;

const EnemySystem = (entities: any, { time }: any) => {
  const engine = entities.physics?.engine;
  const player = entities.player;

  // Check if engine exists
  if (!engine || !engine.world) {
    return entities;
  }

  // Get current screen dimensions (handles landscape correctly)
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

  // 1. Spawning Logic (Side-scrolling: spawn from top)
  frameCount++;
  if (frameCount % GAME_SETTINGS.SPAWN_RATE_ENEMY === 0) {
    // Spawn enemy from top of screen (side-scrolling)
    const x = Math.random() * screenWidth;
    const y = -GAME_CONFIG.ENEMY_SPAWN_OFFSET; // Spawn above screen
    const id = `enemy_${enemyIdCounter++}`;
    entities[id] = createEnemy(engine.world, { x, y }, id);
  }

  // 2. AI / Movement Logic (Chase Player)
  if (player && player.body) {
    const playerPos = player.body.position;
    const now = Date.now();

    Object.keys(entities).forEach(key => {
      if (key.startsWith('enemy_')) {
        const enemy = entities[key];
        
        // Frozen Check
        if (enemy.frozenUntil && now < enemy.frozenUntil) {
            // Stop movement
            if (enemy.body) {
                Matter.Body.setVelocity(enemy.body, { x: 0, y: 0 });
            }
            return; // Skip movement logic
        }

        if (enemy.body) {
            const enemyPos = enemy.body.position;
            const dx = playerPos.x - enemyPos.x;
            const dy = playerPos.y - enemyPos.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Normalize and apply speed
            if (distance > 0) {
                const vx = (dx / distance) * GAME_SETTINGS.ENEMY_SPEED;
                const vy = (dy / distance) * GAME_SETTINGS.ENEMY_SPEED;
                
                Matter.Body.setVelocity(enemy.body, { x: vx, y: vy });
            }
        }
      }
    });
  }

  return entities;
};

export default EnemySystem;

