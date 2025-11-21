import { createEffect } from '../entities/Effect';

let effectIdCounter = 0;

const EffectSystem = (entities: any, { dispatch }: any) => {
  const now = Date.now();

  // Cleanup expired effects
  Object.keys(entities).forEach(key => {
      if (key.startsWith('effect_')) {
          const effect = entities[key];
          if (now > effect.createdAt + effect.duration) {
              delete entities[key];
          }
      }
  });
  
  return entities;
};

// Helper to add effects via events if needed, but usually systems add directly?
// Or we can use global dispatch to add effects.
// Actually, let's handle 'create-effect' event in App.tsx or here?
// GameEngine's dispatch goes to React state, not directly back to Systems.
// But we can return new entities in CollisionSystem directly.

export default EffectSystem;

