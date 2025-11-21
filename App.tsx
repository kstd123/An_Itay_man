import './src/styles/global.css';
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text, Image } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { DeviceMotion } from 'expo-sensors';
import { Audio } from 'expo-av';
import setupEntities from './src/entities';
import Physics from './src/systems/Physics';
import MovePlayer from './src/systems/MovePlayer';
import EnemySystem from './src/systems/EnemySystem';
import SkillSystem from './src/systems/SkillSystem';
import CollisionSystem from './src/systems/CollisionSystem';
import ShootingSystem from './src/systems/ShootingSystem';
import EffectSystem from './src/systems/EffectSystem';
import MainMenu from './src/components/MainMenu';
import Joystick from './src/components/Joystick';
import GameOverModal from './src/components/GameOverModal';
import { GameProvider, useGame } from './src/context/GameContext';
import { accelerometerSignal } from './src/signals/accelerometer';
import { GAME_CONFIG } from './src/utils/constants';

// Create a wrapper component to use the hook
const GameScreen = () => {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [showGameOver, setShowGameOver] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const gameEngine = useRef<GameEngine>(null);

  const { gainXp, gainGold, totalStats, controlMode } = useGame();
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  // Setup background music
  useEffect(() => {
    let soundInstance: Audio.Sound | null = null;

    const loadAndPlayMusic = async () => {
      try {
        // Set audio mode
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });

        // Load and play background music
        const { sound: soundObject } = await Audio.Sound.createAsync(
          require('./src/assets/music/main.mp3'),
          {
            shouldPlay: true,
            isLooping: true,
            volume: 0.5, // 50% volume
          }
        );

        soundInstance = soundObject;
        setSound(soundObject);
      } catch (error) {
        console.warn('Failed to load background music:', error);
      }
    };

    loadAndPlayMusic();

    return () => {
      // Cleanup: unload sound when component unmounts
      if (soundInstance) {
        soundInstance.unloadAsync().catch(console.warn);
      }
    };
  }, []);

  // Control music based on game state
  useEffect(() => {
    const controlMusic = async () => {
      if (!sound) return;

      try {
        if (running) {
          // Resume music when game starts
          await sound.playAsync();
        } else {
          // Pause music when game stops
          await sound.pauseAsync();
        }
      } catch (error) {
        console.warn('Failed to control music:', error);
      }
    };

    controlMusic();
  }, [running, sound]);

  // Setup DeviceMotion for tilt control (more accurate than Accelerometer)
  useEffect(() => {
    let subscription: any;

    const setupDeviceMotion = async () => {
      // Check if DeviceMotion is available
      const isAvailable = await DeviceMotion.isAvailableAsync();
      if (isAvailable) {
        // Set update interval to ~60fps
        DeviceMotion.setUpdateInterval(16);

        subscription = DeviceMotion.addListener((event: any) => {
          // DeviceMotion provides gravity vector which is perfect for tilt detection
          // gravity: { x, y, z } - normalized vector pointing in the direction of gravity
          // In landscape mode:
          // - gravity.x: left/right tilt (negative = left, positive = right)
          // - gravity.y: forward/backward tilt (negative = forward/up, positive = backward/down)
          // - gravity.z: up/down (usually close to 0 when device is flat)

          const gravity = event.gravity || event.accelerationIncludingGravity;

          if (gravity && typeof gravity.x === 'number') {
            // Horizontal tilt: use gravity.x for left/right
            // In landscape, x-axis represents left/right tilt
            const tiltX = Math.max(-1, Math.min(1, gravity.x * 3)); // Scale for better sensitivity

            // Vertical tilt: use gravity.y for forward/backward
            // In landscape, y-axis represents forward/backward tilt
            // Negative y = device top tilted forward (jump up)
            // Positive y = device top tilted backward (move down)
            const tiltY = Math.max(-1, Math.min(1, gravity.y * 3)); // Scale for better sensitivity

            // Apply dead zone to avoid jitter
            const deadZone = GAME_CONFIG.TILT_DEAD_ZONE;
            accelerometerSignal.x = Math.abs(tiltX) > deadZone ? tiltX : 0;
            accelerometerSignal.y = Math.abs(tiltY) > deadZone ? tiltY : 0;
            accelerometerSignal.active = Math.abs(tiltX) > deadZone || Math.abs(tiltY) > deadZone;

            // Debug log (uncomment to see values)
            // console.log('DeviceMotion:', { 
            //   gx: gravity.x.toFixed(2), 
            //   gy: gravity.y.toFixed(2), 
            //   gz: gravity.z?.toFixed(2),
            //   tiltX: tiltX.toFixed(2),
            //   tiltY: tiltY.toFixed(2)
            // });
          }
        });
      } else {
        // Fallback: DeviceMotion not available
        console.warn('DeviceMotion not available, using touch controls');
        accelerometerSignal.active = false;
      }
    };

    setupDeviceMotion();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  // Update control mode in entities when it changes
  useEffect(() => {
    if (running && gameEngine.current) {
      const entities = (gameEngine.current as any).entities;
      if (entities) {
        entities.controlMode = controlMode;
      }
    }
  }, [controlMode, running]);

  const handleEvent = (e: any) => {
    if (e.type === 'score') {
      setScore((prev) => prev + e.value);
    }
    if (e.type === 'damage') {
      setHealth(e.health);
    }
    if (e.type === 'game-over') {
      setRunning(false);
      setFinalScore(score);
      setShowGameOver(true);
      // Reward logic: Use config ratios
      const xpGained = Math.ceil(score * GAME_CONFIG.SCORE_TO_XP_RATIO);
      const goldGained = Math.ceil(score * GAME_CONFIG.SCORE_TO_GOLD_RATIO);
      if (xpGained > 0) gainXp(xpGained);
      if (goldGained > 0) gainGold(goldGained);
    }
  };

  const startGame = () => {
    setScore(0);
    setHealth(totalStats.hp); // Use stat from context
    setRunning(true);
    setShowGameOver(false);
    // Create entities and pass control mode
    const entities = setupEntities();
    entities.controlMode = controlMode; // Pass control mode to entities
    // Use swap to replace all entities
    if (gameEngine.current) {
      (gameEngine.current as any).swap(entities);
    }
  };

  const handleRestart = () => {
    setShowGameOver(false);
    startGame();
  };

  const handleBackToMenu = () => {
    setShowGameOver(false);
    setRunning(false);
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" hidden />

      {/* Background Image */}
      <Image
        source={require('./src/assets/background/01.jpg')}
        className="absolute top-0 left-0 w-full h-full"
        resizeMode="cover"
      />

      <GameEngine
        ref={gameEngine}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'transparent' }}
        systems={[Physics, MovePlayer, EnemySystem, SkillSystem, ShootingSystem, CollisionSystem, EffectSystem]}
        entities={useMemo(() => {
          const entities = setupEntities();
          entities.controlMode = controlMode; // Pass control mode to entities
          return entities;
        }, [])} // Only create once on mount
        running={running}
        onEvent={handleEvent}
      >
        <StatusBar hidden={true} />
      </GameEngine>

      {/* HUD (Only visible when running) */}
      {running && (
        <View className="absolute top-0 left-0 right-0 bottom-0" pointerEvents="box-none">
          <View className="absolute top-12 left-5 w-full pr-10 flex-row justify-between items-center" pointerEvents="none">
            <Text className="text-white font-bold text-xl">Score: {score}</Text>

            {/* Health Bar */}
            <View className="w-32 h-4 bg-gray-700 rounded-full overflow-hidden border border-white">
              <View
                className="h-full bg-red-600"
                style={{ width: `${Math.max(0, Math.min(100, (health / totalStats.hp) * 100))}%` }}
              />
            </View>
          </View>

          {/* Control indicator (only for accelerometer mode) */}
          {controlMode === 'accelerometer' && (
            <View className="absolute bottom-20 left-0 right-0 items-center" pointerEvents="none">
              <View className="bg-black/50 px-4 py-2 rounded">
                <Text className="text-white text-xs opacity-75 text-center">
                  {accelerometerSignal.active
                    ? `左右: ${accelerometerSignal.x.toFixed(2)} | 上下: ${accelerometerSignal.y.toFixed(2)}`
                    : '左右倾斜移动 | 前后倾斜跳跃'}
                </Text>
                <Text className="text-white text-[10px] opacity-50 text-center mt-1">
                  触摸屏幕跳跃
                </Text>
              </View>
            </View>
          )}

          {/* Joystick (only shown in joystick mode) */}
          {controlMode === 'joystick' && <Joystick />}
        </View>
      )}

      {/* Main Menu Overlay */}
      <MainMenu
        isVisible={!running && !showGameOver}
        onStart={startGame}
        currentScore={score}
      />

      {/* Game Over Modal */}
      <GameOverModal
        isVisible={showGameOver}
        score={finalScore}
        onRestart={handleRestart}
        onBackToMenu={handleBackToMenu}
      />

    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <GameProvider>
        <GameScreen />
      </GameProvider>
    </SafeAreaProvider>
  );
}
