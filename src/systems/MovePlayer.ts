import Matter from 'matter-js';
import { joystickSignal } from '../signals/joystick';

const MovePlayer = (entities: any, { touches }: any) => {
  const player = entities.player;
  
  // Read from the external signal
  const moveVector = joystickSignal.vector;

  if (player && player.body) {
    if (joystickSignal.active) {
      // Apply velocity directly for responsive movement
      const speed = 5.0; 
      Matter.Body.setVelocity(player.body, {
         x: moveVector.x * speed,
         y: moveVector.y * speed
      });
    }
  }

  return entities;
};

export default MovePlayer;

