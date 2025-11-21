import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { saveScore, getLeaderboard, LeaderboardEntry } from '../utils/leaderboard';
import { useGame } from '../context/GameContext';

interface GameOverModalProps {
  isVisible: boolean;
  score: number;
  onRestart: () => void;
  onBackToMenu: () => void;
}

const GameOverModal = ({ isVisible, score, onRestart, onBackToMenu }: GameOverModalProps) => {
  const { stats } = useGame();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isNewRecord, setIsNewRecord] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Save score when modal appears
      saveScore(score, stats.level).then(() => {
        // Load leaderboard after saving
        loadLeaderboard();
      });
    }
  }, [isVisible, score, stats.level]);

  const loadLeaderboard = async () => {
    const entries = await getLeaderboard();
    setLeaderboard(entries);
    
    // Check if this is a new record
    if (entries.length > 0) {
      const highestScore = entries[0].score;
      setIsNewRecord(score >= highestScore);
    } else {
      setIsNewRecord(true);
    }
  };

  if (!isVisible) return null;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/90 z-50 justify-center items-center p-6">
      <View className="w-full max-w-lg bg-slate-800 rounded-2xl border border-slate-600 p-6 max-h-[90%]">
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="items-center mb-6">
            <Text className="text-red-500 text-3xl font-black mb-2">MISSION FAILED</Text>
            {isNewRecord && (
              <View className="bg-yellow-500 px-4 py-2 rounded-full mb-2">
                <Text className="text-black font-bold text-sm">🏆 NEW RECORD!</Text>
              </View>
            )}
          </View>

          {/* Score Display */}
          <View className="bg-slate-900/50 p-6 rounded-xl mb-6 items-center border border-slate-700">
            <Text className="text-slate-400 text-sm mb-2">FINAL SCORE</Text>
            <Text className="text-white text-5xl font-black mb-1">{score.toLocaleString()}</Text>
            <Text className="text-slate-500 text-xs">Level {stats.level} • {new Date().toLocaleDateString()}</Text>
          </View>

          {/* Leaderboard */}
          <View className="mb-6">
            <Text className="text-white text-xl font-bold mb-4 text-center">🏆 LEADERBOARD</Text>
            {leaderboard.length === 0 ? (
              <View className="bg-slate-900/50 p-4 rounded-lg">
                <Text className="text-slate-500 text-center">No records yet. Be the first!</Text>
              </View>
            ) : (
              <View>
                {leaderboard.map((entry, index) => {
                  const isCurrentScore = entry.score === score && Math.abs(entry.date - Date.now()) < 1000; // Within 1 second
                  return (
                    <View
                      key={`${entry.date}-${index}`}
                      className={`flex-row items-center justify-between p-3 rounded-lg mb-2 ${
                        isCurrentScore
                          ? 'bg-green-600/30 border-2 border-green-500'
                          : index === 0
                          ? 'bg-yellow-600/20 border border-yellow-500/50'
                          : 'bg-slate-900/50 border border-slate-700'
                      }`}
                    >
                      <View className="flex-row items-center flex-1">
                        <View className="w-8 items-center">
                          {index === 0 ? (
                            <Text className="text-yellow-500 text-lg">🥇</Text>
                          ) : index === 1 ? (
                            <Text className="text-gray-400 text-lg">🥈</Text>
                          ) : index === 2 ? (
                            <Text className="text-orange-600 text-lg">🥉</Text>
                          ) : (
                            <Text className="text-slate-500 text-sm font-bold">#{index + 1}</Text>
                          )}
                        </View>
                        <View className="flex-1 ml-3">
                          <Text className="text-white font-bold text-lg">
                            {entry.score.toLocaleString()}
                          </Text>
                          <Text className="text-slate-400 text-xs">
                            {formatDate(entry.date)}
                            {entry.level && ` • Lv.${entry.level}`}
                          </Text>
                        </View>
                      </View>
                      {isCurrentScore && (
                        <View className="bg-green-500 px-2 py-1 rounded">
                          <Text className="text-white text-xs font-bold">NEW</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View className="flex-row gap-4">
            <TouchableOpacity
              onPress={onBackToMenu}
              className="flex-1 bg-slate-700 py-4 rounded-xl border-b-4 border-slate-900 active:border-b-0 active:translate-y-1"
            >
              <Text className="text-white font-bold text-center">MENU</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onRestart}
              className="flex-1 bg-green-600 py-4 rounded-xl border-b-4 border-green-800 active:border-b-0 active:translate-y-1"
            >
              <Text className="text-white font-black text-center tracking-widest">RETRY</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default GameOverModal;

