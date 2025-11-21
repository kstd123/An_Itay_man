import Matter from 'matter-js';
import { GAME_SETTINGS, GAME_CONFIG, SkillType, WINDOW_WIDTH, WINDOW_HEIGHT } from '../utils/constants';
import { createEffect } from '../entities/Effect';
import { returnProjectileToPool } from './ShootingSystem';

let effectCounter = 0;

const CollisionSystem = (entities: any, { dispatch }: any) => {
  const engine = entities.physics.engine;
  const player = entities.player;
  
  if (!player || !player.body) return entities;

  const distance = (bodyA: Matter.Body, bodyB: Matter.Body) => {
    const dx = bodyA.position.x - bodyB.position.x;
    const dy = bodyA.position.y - bodyB.position.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const playerBody = player.body;

  // Helper to spawn effect
  const spawnEffect = (pos: {x: number, y: number}, type: string, duration: number = 500) => {
      const id = `effect_${effectCounter++}`;
      entities[id] = createEffect(pos, type, duration);
  };

  Object.keys(entities).forEach(key => {
      // ---------------------------
      // 1. Player vs Skill Orb
      // ---------------------------
      if (key.startsWith('skill_')) {
          const skill = entities[key];
          if (Matter.Collision.collides(playerBody, skill.body)) {
              const type = skill.type || SkillType.SHOCKWAVE;
              
              if (type === SkillType.SHOCKWAVE) {
                  const SHOCKWAVE_RADIUS = GAME_CONFIG.SKILL_SHOCKWAVE_SIZE;
                  Object.keys(entities).forEach(enemyKey => {
                      if (enemyKey.startsWith('enemy_')) {
                          const enemy = entities[enemyKey];
                          const dist = distance(playerBody, enemy.body);
                          if (dist < SHOCKWAVE_RADIUS) {
                              Matter.World.remove(engine.world, enemy.body);
                              delete entities[enemyKey];
                              dispatch({ type: 'score', value: GAME_CONFIG.ENEMY_KILL_SCORE });
                          }
                      }
                  });
                  spawnEffect(playerBody.position, 'shockwave');
              } 
              else if (type === SkillType.NUKE) {
                  Object.keys(entities).forEach(enemyKey => {
                      if (enemyKey.startsWith('enemy_')) {
                          const enemy = entities[enemyKey];
                          Matter.World.remove(engine.world, enemy.body);
                          delete entities[enemyKey];
                          dispatch({ type: 'score', value: 2 });
                      }
                  });
                  spawnEffect({ x: WINDOW_WIDTH/2, y: WINDOW_HEIGHT/2 }, 'explosion', 800);
              }
              else if (type === SkillType.FREEZE) {
                   const freezeTime = 5000;
                   Object.keys(entities).forEach(enemyKey => {
                      if (enemyKey.startsWith('enemy_')) {
                          entities[enemyKey].frozenUntil = Date.now() + freezeTime;
                      }
                  });
                  spawnEffect({ x: WINDOW_WIDTH/2, y: WINDOW_HEIGHT/2 }, 'freeze', 1000);
              }

              dispatch({ type: 'score', value: 10 });
              Matter.World.remove(engine.world, skill.body);
              delete entities[key];
          }
      }
      
      // ---------------------------
      // 2. Projectile vs Enemy
      // ---------------------------
      if (key.startsWith('projectile_')) {
          const projectile = entities[key];
           Object.keys(entities).forEach(enemyKey => {
              if (enemyKey.startsWith('enemy_')) {
                  const enemy = entities[enemyKey];
                  if (Matter.Collision.collides(projectile.body, enemy.body)) {
                      enemy.health = (enemy.health || GAME_CONFIG.ENEMY_HEALTH) - 10;
                      
                      // POOLING: Return projectile instead of just removing
                      returnProjectileToPool(engine, projectile);
                      delete entities[key];

                      if (enemy.health <= 0) {
                          Matter.World.remove(engine.world, enemy.body);
                          delete entities[enemyKey];
                          dispatch({ type: 'score', value: GAME_CONFIG.ENEMY_KILL_SCORE });
                      } else {
                          Matter.Body.applyForce(enemy.body, enemy.body.position, {
                              x: projectile.body.velocity.x * GAME_CONFIG.PROJECTILE_KNOCKBACK_MULTIPLIER,
                              y: projectile.body.velocity.y * GAME_CONFIG.PROJECTILE_KNOCKBACK_MULTIPLIER
                          });
                      }
                  }
              }
           });
      }

      // ---------------------------
      // 3. Player vs Enemy
      // ---------------------------
      if (key.startsWith('enemy_')) {
          const enemy = entities[key];
          // Use Matter.Collision for precise check
          if (entities[key]) { // Check existence again as it might be killed by projectile above
            const collision = Matter.Collision.collides(playerBody, enemy.body);
            
            if (collision) {
                 if (!player.invulnerableUntil || Date.now() > player.invulnerableUntil) {
                     player.health -= 10;
                     player.invulnerableUntil = Date.now() + 500; 
                     dispatch({ type: 'damage', health: player.health });
                     
                     if (player.health <= 0) {
                         dispatch({ type: 'game-over' });
                     }
                 }

                 // Knockback
                 const angle = Math.atan2(
                     enemy.body.position.y - playerBody.position.y,
                     enemy.body.position.x - playerBody.position.x
                 );
                 
                 Matter.Body.setVelocity(enemy.body, {
                     x: Math.cos(angle) * 10,
                     y: Math.sin(angle) * 10
                 });
            }
          }
      }
  });

  return entities;
};

export default CollisionSystem;
