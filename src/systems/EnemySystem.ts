import Matter from 'matter-js';
import { createEnemy } from '../entities/Enemy';
import { WINDOW_WIDTH, WINDOW_HEIGHT, GAME_SETTINGS } from '../utils/constants';

let frameCount = 0;
let enemyIdCounter = 0;

const EnemySystem = (entities: any, { time }: any) => {
  const engine = entities.physics.engine;
  const player = entities.player;

  // 1. Spawning Logic
  frameCount++;
  if (frameCount % GAME_SETTINGS.SPAWN_RATE_ENEMY === 0) {
    // Spawn enemy at random edge
    const edge = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left
    let x = 0, y = 0;
    const buffer = 50; // Spawn outside screen

    switch (edge) {
      case 0: x = Math.random() * WINDOW_WIDTH; y = -buffer; break;
      case 1: x = WINDOW_WIDTH + buffer; y = Math.random() * WINDOW_HEIGHT; break;
      case 2: x = Math.random() * WINDOW_WIDTH; y = WINDOW_HEIGHT + buffer; break;
      case 3: x = -buffer; y = Math.random() * WINDOW_HEIGHT; break;
    }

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

