import './src/styles/global.css';
import React, { useState, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import setupEntities from './src/entities';
import Physics from './src/systems/Physics';
import MovePlayer from './src/systems/MovePlayer';
import EnemySystem from './src/systems/EnemySystem';
import SkillSystem from './src/systems/SkillSystem';
import CollisionSystem from './src/systems/CollisionSystem';
import ShootingSystem from './src/systems/ShootingSystem';
import EffectSystem from './src/systems/EffectSystem';
import Joystick from './src/components/Joystick';
import MainMenu from './src/components/MainMenu';

export default function App() {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const gameEngine = useRef<GameEngine>(null);

  const handleEvent = (e: any) => {
    if (e.type === 'score') {
      setScore((prev) => prev + e.value);
    }
    if (e.type === 'damage') {
      setHealth(e.health);
    }
    if (e.type === 'game-over') {
      setRunning(false);
    }
  };

  const startGame = () => {
    setScore(0);
    setHealth(100);
    setRunning(true);
    (gameEngine.current as any)?.swap(setupEntities());
  };

  return (
    <SafeAreaProvider>
      <View className="flex-1 bg-black">
        <StatusBar style="light" hidden />

        <GameEngine
          ref={gameEngine}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#000000' }}
          systems={[Physics, MovePlayer, EnemySystem, SkillSystem, ShootingSystem, CollisionSystem, EffectSystem]}
          entities={setupEntities()}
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
                  style={{ width: `${health}%` }}
                />
              </View>
            </View>

            <Joystick />
          </View>
        )}

        {/* Main Menu Overlay */}
        <MainMenu
          isVisible={!running}
          onStart={startGame}
          currentScore={score}
        />

      </View>
    </SafeAreaProvider>
  );
}
