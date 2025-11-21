import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LeaderboardEntry {
  score: number;
  date: number; // Timestamp
  level?: number;
}

const LEADERBOARD_KEY = '@game_leaderboard';
const MAX_ENTRIES = 10; // Top 10 scores

export const saveScore = async (score: number, level?: number): Promise<void> => {
  try {
    const entry: LeaderboardEntry = {
      score,
      date: Date.now(),
      level,
    };

    const existingData = await AsyncStorage.getItem(LEADERBOARD_KEY);
    let leaderboard: LeaderboardEntry[] = existingData ? JSON.parse(existingData) : [];

    // Add new entry
    leaderboard.push(entry);

    // Sort by score (descending)
    leaderboard.sort((a, b) => b.score - a.score);

    // Keep only top entries
    leaderboard = leaderboard.slice(0, MAX_ENTRIES);

    // Save back to storage
    await AsyncStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
  } catch (error) {
    console.error('Failed to save score:', error);
  }
};

export const getLeaderboard = async (): Promise<LeaderboardEntry[]> => {
  try {
    const data = await AsyncStorage.getItem(LEADERBOARD_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Failed to get leaderboard:', error);
    return [];
  }
};

export const clearLeaderboard = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(LEADERBOARD_KEY);
  } catch (error) {
    console.error('Failed to clear leaderboard:', error);
  }
};

