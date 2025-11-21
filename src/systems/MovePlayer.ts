import Matter from 'matter-js';
import { Dimensions } from 'react-native';
import { accelerometerSignal } from '../signals/accelerometer';
import { joystickSignal } from '../signals/joystick';
import { GAME_CONFIG } from '../utils/constants';

// Get control mode from entities (passed from App)
const getControlMode = (entities: any): 'accelerometer' | 'joystick' => {
  return entities.controlMode || 'joystick';
};

const MovePlayer = (entities: any, { touches, time }: any) => {
  const player = entities.player;
  const controlMode = getControlMode(entities);

  if (player && player.body) {
    const moveSpeed = GAME_CONFIG.PLAYER_MOVE_SPEED;
    const jumpForce = GAME_CONFIG.PLAYER_JUMP_FORCE;
    const downForce = GAME_CONFIG.PLAYER_DOWN_FORCE;

    const currentVelocity = player.body.velocity;
    let newVelocityX = currentVelocity.x;
    let newVelocityY = currentVelocity.y;

    // Ground detection: Check if player is near the bottom wall (shared by both modes)
    const { height: screenHeight } = Dimensions.get('window');
    const playerY = player.body.position.y;
    const groundY = screenHeight - GAME_CONFIG.SAFE_MARGIN - (GAME_CONFIG.WALL_THICKNESS / 2);
    const groundThreshold = GAME_CONFIG.GROUND_DETECTION_THRESHOLD;

    player.isOnGround = Math.abs(playerY - groundY) < groundThreshold &&
      currentVelocity.y < GAME_CONFIG.GROUND_DETECTION_VELOCITY_THRESHOLD;

    // Allow jumping if on ground
    if (player.isOnGround) {
      player.canJump = true;
    }

    // Apply movement based on control mode
    if (controlMode === 'joystick') {
      // Joystick mode
      const moveVector = joystickSignal.vector;

      if (joystickSignal.active) {
        newVelocityX = moveVector.x * moveSpeed;

        // Joystick Y-axis for vertical movement (with reduced sensitivity)
        if (moveVector.y < GAME_CONFIG.JOYSTICK_JUMP_THRESHOLD) {
          // Up on joystick = move up (jump if on ground, or apply upward force in air)
          if (player.canJump && player.isOnGround) {
            // On ground: full jump (with sensitivity multiplier)
            newVelocityY = -jumpForce * GAME_CONFIG.JOYSTICK_VERTICAL_SENSITIVITY;
            player.canJump = false;
            player.isOnGround = false;
          } else if (!player.isOnGround) {
            // In air: apply continuous upward force for sustained upward movement (reduced sensitivity)
            const upwardForce = -jumpForce * GAME_CONFIG.TILT_UPWARD_FORCE_MULTIPLIER * GAME_CONFIG.JOYSTICK_VERTICAL_SENSITIVITY * Math.abs(moveVector.y);
            newVelocityY = Math.min(newVelocityY + upwardForce, GAME_CONFIG.MIN_UPWARD_VELOCITY);
          }
        } else if (moveVector.y > GAME_CONFIG.JOYSTICK_DOWN_THRESHOLD) {
          // Down on joystick = faster fall (with reduced sensitivity)
          if (!player.isOnGround) {
            const downwardForce = downForce * GAME_CONFIG.JOYSTICK_VERTICAL_SENSITIVITY * Math.abs(moveVector.y);
            newVelocityY = Math.min(currentVelocity.y + downwardForce, GAME_CONFIG.MAX_FALL_SPEED);
          }
        }
      } else {
        // Apply friction when joystick is not active
        newVelocityX = currentVelocity.x * GAME_CONFIG.PLAYER_FRICTION;
      }
    } else {
      // Accelerometer mode (default)
      const tiltX = accelerometerSignal.x; // Horizontal (left/right)
      const tiltY = accelerometerSignal.y; // Vertical (forward/backward)

      // Apply horizontal movement based on X-axis tilt
      if (Math.abs(tiltX) > GAME_CONFIG.TILT_DEAD_ZONE) {
        newVelocityX = tiltX * moveSpeed;
      } else {
        // Apply friction when not tilting horizontally
        newVelocityX = currentVelocity.x * GAME_CONFIG.PLAYER_FRICTION;
      }

      // Apply vertical movement based on Y-axis tilt (only for accelerometer mode)
      if (Math.abs(tiltY) > GAME_CONFIG.TILT_DEAD_ZONE) {
        if (tiltY < 0) {
          // Forward tilt (negative y) = jump up / move up
          if (player.canJump && player.isOnGround) {
            // On ground: full jump
            newVelocityY = -jumpForce;
            player.canJump = false;
            player.isOnGround = false;
          } else if (!player.isOnGround) {
            // In air: apply continuous upward force
            // This allows sustained upward movement while tilting
            const upwardForce = -jumpForce * GAME_CONFIG.TILT_UPWARD_FORCE_MULTIPLIER * Math.abs(tiltY);
            newVelocityY = Math.min(newVelocityY + upwardForce, GAME_CONFIG.MIN_UPWARD_VELOCITY);
          }
        } else {
          // Backward tilt (positive y) = move down faster
          if (!player.isOnGround) {
            // Increase downward velocity when tilting back
            const downwardForce = downForce * Math.abs(tiltY); // Proportional to tilt
            newVelocityY = Math.min(newVelocityY + downwardForce, GAME_CONFIG.MAX_FALL_SPEED);
          }
        }
      }
    }

    // Apply the calculated velocities
    Matter.Body.setVelocity(player.body, {
      x: newVelocityX,
      y: newVelocityY
    });

    // Jump on screen tap (optional fallback)
    if (touches && touches.length > 0) {
      const touch = touches.find((t: any) => t.type === 'press');
      if (touch && player.canJump && player.isOnGround) {
        // Jump upward
        Matter.Body.setVelocity(player.body, {
          x: newVelocityX,
          y: -jumpForce
        });
        player.canJump = false;
        player.isOnGround = false;
      }
    }
  }

  return entities;
};

export default MovePlayer;

