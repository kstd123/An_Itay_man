import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import InventoryModal from './InventoryModal';
import SettingsModal from './SettingsModal';
import LeaderboardModal from './LeaderboardModal';
import { useGame } from '../context/GameContext';

const MainMenu = ({ onStart, isVisible, currentScore }: any) => {
    const [showInventory, setShowInventory] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const { stats } = useGame();

    if (!isVisible) return null;

    return (
        <View className="absolute top-0 left-0 right-0 bottom-0 bg-slate-900 z-50">

            {/* Background Decoration */}
            <View className="absolute top-0 left-0 right-0 h-1/2 bg-slate-800 rounded-b-[100px] scale-x-150 opacity-50" />

            <View className="flex-1 flex-row justify-center items-center p-8">

                {/* Left Side: Title and Info */}
                <View className="flex-1 items-center justify-center pr-6">
                    {/* Title Section */}
                    <View className="items-center mb-8">
                        <Text className="text-yellow-500 font-bold tracking-[10px] text-xs mb-2">TACTICAL RPG</Text>
                        <Text className="text-white text-4xl font-black text-center tracking-tighter shadow-lg">
                            AN ITALIAN
                            {'\n'}
                            <Text className="text-green-600">VETERAN</Text>
                        </Text>
                    </View>

                    {/* Player Briefing Card */}
                    <View className="w-full max-w-sm bg-slate-800/80 p-5 rounded-2xl border border-slate-600 shadow-2xl">
                        <View className="flex-row justify-between items-end mb-3 border-b border-slate-600 pb-3">
                            <View>
                                <Text className="text-slate-400 text-xs font-bold">OPERATIVE</Text>
                                <Text className="text-white text-xl font-bold">UNKNOWN SOLDIER</Text>
                            </View>
                            <View className="items-end">
                                <Text className="text-yellow-500 text-lg font-bold">LVL {stats.level}</Text>
                            </View>
                        </View>

                        <View className="flex-row justify-between">
                            <View>
                                <Text className="text-slate-500 text-xs">LAST SCORE</Text>
                                <Text className="text-white text-lg">{currentScore}</Text>
                            </View>
                            <View className="items-end">
                                <Text className="text-slate-500 text-xs">FUNDS</Text>
                                <Text className="text-green-400 text-lg">${stats.gold}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Right Side: Action Buttons */}
                <View className="flex-1 items-center justify-center pl-6 max-w-sm">
                    <TouchableOpacity
                        onPress={onStart}
                        className="w-full bg-green-600 py-6 rounded-xl mb-4 shadow-lg border-b-4 border-green-800 active:border-b-0 active:translate-y-1"
                    >
                        <Text className="text-white font-black text-center text-xl tracking-widest">DEPLOY MISSION</Text>
                    </TouchableOpacity>

                    <View className="flex-row gap-4 w-full mb-4">
                        <TouchableOpacity
                            onPress={() => setShowInventory(true)}
                            className="flex-1 bg-slate-700 py-5 rounded-xl border-b-4 border-slate-900 active:border-b-0 active:translate-y-1"
                        >
                            <Text className="text-white font-bold text-center">BARRACKS</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="flex-1 bg-slate-700 py-5 rounded-xl border-b-4 border-slate-900 active:border-b-0 active:translate-y-1 opacity-50">
                            <Text className="text-white font-bold text-center">SHOP</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row gap-4 w-full">
                        <TouchableOpacity
                            onPress={() => setShowLeaderboard(true)}
                            className="flex-1 bg-slate-700 py-4 rounded-xl border-b-4 border-slate-900 active:border-b-0 active:translate-y-1"
                        >
                            <Text className="text-white font-bold text-center">🏆 RANK</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setShowSettings(true)}
                            className="flex-1 bg-slate-700 py-4 rounded-xl border-b-4 border-slate-900 active:border-b-0 active:translate-y-1"
                        >
                            <Text className="text-white font-bold text-center">⚙️ SETTINGS</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>

            {/* Modals */}
            <InventoryModal
                isVisible={showInventory}
                onClose={() => setShowInventory(false)}
            />
            <SettingsModal
                isVisible={showSettings}
                onClose={() => setShowSettings(false)}
            />
            <LeaderboardModal
                isVisible={showLeaderboard}
                onClose={() => setShowLeaderboard(false)}
            />
        </View>
    );
};

export default MainMenu;
