import Matter from 'matter-js';
import { Dimensions } from 'react-native';

const Physics = (entities: any, { time }: any) => {
  const engine = entities.physics?.engine;
  
  // Check if engine exists
  if (!engine) {
    return entities;
  }
  
  // Update the physics engine
  // time.delta is in milliseconds, Matter.Engine.update expects delta in ms (usually) 
  // or we can use a fixed step. standard is just update(engine, delta).
  Matter.Engine.update(engine, time.delta);

  return entities;
};

export default Physics;

