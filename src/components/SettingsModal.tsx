import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useGame, ControlMode } from '../context/GameContext';

interface SettingsModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const SettingsModal = ({ isVisible, onClose }: SettingsModalProps) => {
  if (!isVisible) return null;

  const { controlMode, setControlMode } = useGame();

  const handleSelectMode = (mode: ControlMode) => {
    setControlMode(mode);
  };

  return (
    <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/95 z-50 justify-center items-center p-6">
      <View className="w-full max-w-md bg-slate-800 rounded-2xl border border-slate-600 p-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-white text-2xl font-bold">SETTINGS</Text>
          <TouchableOpacity onPress={onClose} className="bg-red-600 px-4 py-2 rounded">
            <Text className="text-white font-bold">CLOSE</Text>
          </TouchableOpacity>
        </View>

        {/* Control Mode Selection */}
        <View className="mb-6">
          <Text className="text-white text-lg font-bold mb-4">CONTROL MODE</Text>
          
          {/* Accelerometer Option */}
          <TouchableOpacity
            onPress={() => handleSelectMode('accelerometer')}
            className={`mb-3 p-4 rounded-xl border-2 ${
              controlMode === 'accelerometer'
                ? 'bg-green-600/30 border-green-500'
                : 'bg-slate-700/50 border-slate-600'
            }`}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-white font-bold text-lg mb-1">Gravity Control</Text>
                <Text className="text-gray-400 text-sm">
                  Tilt your device to move and jump
                </Text>
              </View>
              {controlMode === 'accelerometer' && (
                <View className="w-6 h-6 bg-green-500 rounded-full items-center justify-center ml-4">
                  <Text className="text-white text-xs">✓</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>

          {/* Joystick Option */}
          <TouchableOpacity
            onPress={() => handleSelectMode('joystick')}
            className={`p-4 rounded-xl border-2 ${
              controlMode === 'joystick'
                ? 'bg-green-600/30 border-green-500'
                : 'bg-slate-700/50 border-slate-600'
            }`}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-white font-bold text-lg mb-1">Virtual Joystick</Text>
                <Text className="text-gray-400 text-sm">
                  Use on-screen joystick to control
                </Text>
              </View>
              {controlMode === 'joystick' && (
                <View className="w-6 h-6 bg-green-500 rounded-full items-center justify-center ml-4">
                  <Text className="text-white text-xs">✓</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View className="bg-slate-900/50 p-3 rounded-lg">
          <Text className="text-gray-400 text-xs text-center">
            Changes take effect immediately
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SettingsModal;

