import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { getLeaderboard, LeaderboardEntry, clearLeaderboard } from '../utils/leaderboard';

interface LeaderboardModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const LeaderboardModal = ({ isVisible, onClose }: LeaderboardModalProps) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    if (isVisible) {
      loadLeaderboard();
    }
  }, [isVisible]);

  const loadLeaderboard = async () => {
    const entries = await getLeaderboard();
    setLeaderboard(entries);
  };

  const handleClear = async () => {
    await clearLeaderboard();
    setLeaderboard([]);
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
    <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/95 z-50 justify-center items-center p-6">
      <View className="w-full max-w-md bg-slate-800 rounded-2xl border border-slate-600 p-6 max-h-[90%]">
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-white text-2xl font-bold">🏆 LEADERBOARD</Text>
            <View className="flex-row gap-2">
              {leaderboard.length > 0 && (
                <TouchableOpacity
                  onPress={handleClear}
                  className="bg-red-600/50 px-3 py-2 rounded"
                >
                  <Text className="text-white text-xs font-bold">CLEAR</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={onClose} className="bg-slate-700 px-4 py-2 rounded">
                <Text className="text-white font-bold">CLOSE</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Leaderboard List */}
          {leaderboard.length === 0 ? (
            <View className="bg-slate-900/50 p-8 rounded-lg items-center">
              <Text className="text-slate-500 text-center text-lg mb-2">No records yet</Text>
              <Text className="text-slate-600 text-center text-sm">
                Play the game to set your first record!
              </Text>
            </View>
          ) : (
            <View>
              {leaderboard.map((entry, index) => (
                <View
                  key={`${entry.date}-${index}`}
                  className={`flex-row items-center justify-between p-4 rounded-lg mb-2 ${
                    index === 0
                      ? 'bg-yellow-600/20 border-2 border-yellow-500'
                      : index === 1
                      ? 'bg-gray-600/20 border border-gray-500/50'
                      : index === 2
                      ? 'bg-orange-600/20 border border-orange-500/50'
                      : 'bg-slate-900/50 border border-slate-700'
                  }`}
                >
                  <View className="flex-row items-center flex-1">
                    <View className="w-10 items-center">
                      {index === 0 ? (
                        <Text className="text-yellow-500 text-2xl">🥇</Text>
                      ) : index === 1 ? (
                        <Text className="text-gray-400 text-2xl">🥈</Text>
                      ) : index === 2 ? (
                        <Text className="text-orange-600 text-2xl">🥉</Text>
                      ) : (
                        <Text className="text-slate-500 text-sm font-bold">#{index + 1}</Text>
                      )}
                    </View>
                    <View className="flex-1 ml-4">
                      <Text className="text-white font-bold text-lg">
                        {entry.score.toLocaleString()}
                      </Text>
                      <Text className="text-slate-400 text-xs">
                        {formatDate(entry.date)}
                        {entry.level && ` • Level ${entry.level}`}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default LeaderboardModal;

