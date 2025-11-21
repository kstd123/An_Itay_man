import Matter from 'matter-js';
import { Dimensions } from 'react-native';
import { createPlayer } from './Player';
import { COLLISION_CATEGORIES, GAME_CONFIG } from '../utils/constants';

// Get current screen dimensions (handles landscape mode correctly)
const getScreenDimensions = () => {
  const { width, height } = Dimensions.get('window');
  // In landscape, width > height
  return { width, height };
};

const createWalls = (world: Matter.World, screenWidth: number, screenHeight: number) => {
  const walls: Matter.Body[] = [];

  // Top wall (prevent player from going off screen)
  const topWall = Matter.Bodies.rectangle(
    screenWidth / 2,
    GAME_CONFIG.SAFE_MARGIN + GAME_CONFIG.WALL_THICKNESS / 2,
    screenWidth,
    GAME_CONFIG.WALL_THICKNESS,
    {
      isStatic: true,
      label: 'Wall-Top',
      collisionFilter: {
        category: COLLISION_CATEGORIES.WALL,
        mask: COLLISION_CATEGORIES.PLAYER | COLLISION_CATEGORIES.ENEMY | COLLISION_CATEGORIES.PROJECTILE,
      },
    }
  );

  // Bottom wall (ground for side-scrolling)
  const bottomWall = Matter.Bodies.rectangle(
    screenWidth / 2,
    screenHeight - GAME_CONFIG.SAFE_MARGIN - GAME_CONFIG.WALL_THICKNESS / 2,
    screenWidth,
    GAME_CONFIG.WALL_THICKNESS,
    {
      isStatic: true,
      label: 'Wall-Bottom',
      collisionFilter: {
        category: COLLISION_CATEGORIES.WALL,
        mask: COLLISION_CATEGORIES.PLAYER | COLLISION_CATEGORIES.ENEMY | COLLISION_CATEGORIES.PROJECTILE,
      },
    }
  );

  // Left wall
  const leftWall = Matter.Bodies.rectangle(
    GAME_CONFIG.SAFE_MARGIN + GAME_CONFIG.WALL_THICKNESS / 2,
    screenHeight / 2,
    GAME_CONFIG.WALL_THICKNESS,
    screenHeight - (GAME_CONFIG.SAFE_MARGIN * 2),
    {
      isStatic: true,
      label: 'Wall-Left',
      collisionFilter: {
        category: COLLISION_CATEGORIES.WALL,
        mask: COLLISION_CATEGORIES.PLAYER | COLLISION_CATEGORIES.ENEMY | COLLISION_CATEGORIES.PROJECTILE,
      },
    }
  );

  // Right wall
  const rightWall = Matter.Bodies.rectangle(
    screenWidth - GAME_CONFIG.SAFE_MARGIN - GAME_CONFIG.WALL_THICKNESS / 2,
    screenHeight / 2,
    GAME_CONFIG.WALL_THICKNESS,
    screenHeight - (GAME_CONFIG.SAFE_MARGIN * 2),
    {
      isStatic: true,
      label: 'Wall-Right',
      collisionFilter: {
        category: COLLISION_CATEGORIES.WALL,
        mask: COLLISION_CATEGORIES.PLAYER | COLLISION_CATEGORIES.ENEMY | COLLISION_CATEGORIES.PROJECTILE,
      },
    }
  );

  walls.push(topWall, bottomWall, leftWall, rightWall);
  Matter.World.add(world, walls);

  return walls;
};

export default () => {
  const { width: screenWidth, height: screenHeight } = getScreenDimensions();

  const engine = Matter.Engine.create({ enableSleeping: false });
  const world = engine.world;

  // Enable gravity for side-scrolling platformer
  engine.gravity.y = GAME_CONFIG.GRAVITY_Y;

  // Player starts in the center of screen for better movement freedom
  const player = createPlayer(world, {
    x: screenWidth / 2,
    y: screenHeight / 2 // Start in center, not at bottom
  });

  // Create boundary walls with 10px safe margin (side-scrolling: left, right, bottom)
  const walls = createWalls(world, screenWidth, screenHeight);

  // Debug: Log entity positions
  console.log('Entities initialized:', {
    player: { x: player.body.position.x, y: player.body.position.y },
    screen: { width: screenWidth, height: screenHeight }
  });

  return {
    physics: { engine, world },
    player,
    walls,
    controlMode: 'joystick', // Default, will be updated by App
  };

};