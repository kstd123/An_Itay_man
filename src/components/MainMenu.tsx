import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { BlurView } from 'expo-blur'; // Requires install, or use simple view

const MainMenu = ({ onStart, isVisible, currentScore }: any) => {
  if (!isVisible) return null;

  return (
    <View className="absolute top-0 left-0 right-0 bottom-0 justify-center items-center bg-black/80 z-50">
      <Text className="text-white text-4xl font-bold mb-2">An Italian Veteran</Text>
      <Text className="text-gray-400 text-lg mb-10">Survive the chaos.</Text>
      
      {currentScore > 0 && (
          <Text className="text-yellow-400 text-xl mb-6">Last Score: {currentScore}</Text>
      )}

      <TouchableOpacity 
        onPress={onStart}
        className="bg-green-600 px-8 py-4 rounded-lg mb-4 active:bg-green-700"
      >
        <Text className="text-white font-bold text-xl">Start Mission</Text>
      </TouchableOpacity>

      <View className="flex-row gap-4">
        <TouchableOpacity className="bg-gray-700 px-6 py-3 rounded-lg">
           <Text className="text-white">Inventory</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-gray-700 px-6 py-3 rounded-lg">
           <Text className="text-white">Leaderboard</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MainMenu;

