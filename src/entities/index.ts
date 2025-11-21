import Matter from 'matter-js';
import { createPlayer } from './Player';
import { WINDOW_WIDTH, WINDOW_HEIGHT } from '../utils/constants';

export default () => {
  const engine = Matter.Engine.create({ enableSleeping: false });
  const world = engine.world;

  // Disable gravity for top-down view
  engine.gravity.y = 0;

  const player = createPlayer(world, { x: WINDOW_WIDTH / 2, y: WINDOW_HEIGHT / 2 });

  // Add walls?
  // ...

  return {
    physics: { engine, world },
    player,
  };
};

