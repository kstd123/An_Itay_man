import Matter from 'matter-js';
import { Dimensions } from 'react-native';
import { createProjectile } from '../entities/Projectile';
import { GAME_SETTINGS } from '../utils/constants';

// --- OBJECT POOLING IMPLEMENTATION ---
// In a pure ECS, we might reuse the ID. 
// Since we are using React Native Game Engine where entities are an object { id: entity },
// "Pooling" means keeping a cache of created Matter bodies or entities that are currently 'inactive'.
// However, Matter.js bodies should be removed from world when inactive.

// Simple Pool Logic:
// 1. Global array of inactive projectile entities.
// 2. When needing a projectile, pop from pool, reset position/velocity, add to World.
// 3. When destroying, remove from World, push to pool.

const projectilePool: any[] = [];

const getProjectileFromPool = (engine: Matter.Engine, pos: { x: number, y: number }, velocity: { x: number, y: number }) => {
    let entity;
    if (projectilePool.length > 0) {
        entity = projectilePool.pop();
        // Reset Body
        Matter.Body.setPosition(entity.body, pos);
        Matter.Body.setVelocity(entity.body, velocity);
        // Re-add to world
        Matter.World.add(engine.world, entity.body);
    } else {
        entity = createProjectile(engine.world, pos, velocity);
    }
    return entity;
};

export const returnProjectileToPool = (engine: Matter.Engine, entity: any) => {
    Matter.World.remove(engine.world, entity.body);
    // Reset state if needed
    projectilePool.push(entity);
};


let frameCount = 0;
let projectileIdCounter = 0;

const ShootingSystem = (entities: any, { time }: any) => {
    const engine = entities.physics.engine;
    const player = entities.player;

    if (!player || !player.body) return entities;

    frameCount++;

    // Fire Logic
    if (frameCount % GAME_SETTINGS.FIRE_RATE === 0) {
        let nearestEnemy: any = null;
        let minDist = Infinity;
        const playerPos = player.body.position;

        Object.keys(entities).forEach(key => {
            if (key.startsWith('enemy_')) {
                const enemy = entities[key];
                if (enemy.body) {
                    const dx = enemy.body.position.x - playerPos.x;
                    const dy = enemy.body.position.y - playerPos.y;
                    const dist = dx * dx + dy * dy;

                    if (dist < minDist) {
                        minDist = dist;
                        nearestEnemy = enemy;
                    }
                }
            }
        });

        if (nearestEnemy) {
            const dx = nearestEnemy.body.position.x - playerPos.x;
            const dy = nearestEnemy.body.position.y - playerPos.y;
            const mag = Math.sqrt(dx * dx + dy * dy);
            const vx = (dx / mag) * GAME_SETTINGS.PROJECTILE_SPEED;
            const vy = (dy / mag) * GAME_SETTINGS.PROJECTILE_SPEED;

            const id = `projectile_${projectileIdCounter++}`;
            // USE POOL
            entities[id] = getProjectileFromPool(engine, { x: playerPos.x, y: playerPos.y }, { x: vx, y: vy });
        }
    }

    // Cleanup Logic (Out of bounds)
    // We should loop through projectiles and return them to pool if they go too far
    // Or let CollisionSystem handle "hit" returns.
    // But missed shots need cleanup.

    // TODO: Add out-of-bounds cleanup here or in a separate cleaner system.
    // For now, we rely on them hitting something or drifting forever (bad for memory).
    // Let's add simple cleanup:

    // Cleanup projectiles that are out of bounds (use dynamic screen size)
    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
    const cleanupMargin = GAME_SETTINGS.PROJECTILE_CLEANUP_MARGIN;

    Object.keys(entities).forEach(key => {
        if (key.startsWith('projectile_')) {
            const p = entities[key];
            const pos = p.body.position;
            // Clean up projectiles that are far outside screen bounds
            if (pos.x < -cleanupMargin || pos.x > screenWidth + cleanupMargin ||
                pos.y < -cleanupMargin || pos.y > screenHeight + cleanupMargin) {
                returnProjectileToPool(engine, p);
                delete entities[key];
            }
        }
    });

    return entities;
};

export default ShootingSystem;
