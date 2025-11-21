import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Item, ITEMS, INITIAL_INVENTORY } from '../data/items';
import { GAME_CONFIG } from '../utils/constants';

interface PlayerStats {
  level: number;
  xp: number;
  maxXp: number;
  gold: number;
  baseAtk: number;
  baseDef: number;
  baseHp: number;
}

interface Equipment {
  weapon: string | null;
  armor: string | null;
  accessory: string | null;
}

export type ControlMode = 'accelerometer' | 'joystick';

interface GameContextType {
  stats: PlayerStats;
  inventory: string[]; // Array of Item IDs
  equipment: Equipment;
  controlMode: ControlMode;
  setControlMode: (mode: ControlMode) => void;
  equipItem: (itemId: string) => void;
  unequipItem: (slot: keyof Equipment) => void;
  gainXp: (amount: number) => void;
  gainGold: (amount: number) => void;
  totalStats: { atk: number; def: number; hp: number; spd: number };
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [stats, setStats] = useState<PlayerStats>({
    level: 1,
    xp: GAME_CONFIG.INITIAL_XP,
    maxXp: GAME_CONFIG.INITIAL_MAX_XP,
    gold: 0,
    baseAtk: GAME_CONFIG.BASE_ATTACK,
    baseDef: GAME_CONFIG.BASE_DEFENSE,
    baseHp: GAME_CONFIG.BASE_HP,
  });

  const [inventory, setInventory] = useState<string[]>(INITIAL_INVENTORY);
  const [equipment, setEquipment] = useState<Equipment>({
    weapon: 'weapon_01',
    armor: null,
    accessory: null,
  });
  
  // Control mode: 'accelerometer' or 'joystick'
  const [controlMode, setControlMode] = useState<ControlMode>('joystick');

  const gainXp = (amount: number) => {
    setStats((prev) => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newMaxXp = prev.maxXp;
      let newBaseAtk = prev.baseAtk;
      let newBaseDef = prev.baseDef;
      let newBaseHp = prev.baseHp;

      // Level up logic
      while (newXp >= newMaxXp) {
        newXp -= newMaxXp;
        newLevel += 1;
        newMaxXp = Math.floor(newMaxXp * GAME_CONFIG.XP_MULTIPLIER);
        newBaseAtk += GAME_CONFIG.LEVEL_UP_ATK_BONUS;
        newBaseDef += GAME_CONFIG.LEVEL_UP_DEF_BONUS;
        newBaseHp += GAME_CONFIG.LEVEL_UP_HP_BONUS;
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        maxXp: newMaxXp,
        baseAtk: newBaseAtk,
        baseDef: newBaseDef,
        baseHp: newBaseHp,
      };
    });
  };

  const gainGold = (amount: number) => {
    setStats(prev => ({ ...prev, gold: prev.gold + amount }));
  };

  const equipItem = (itemId: string) => {
    const item = ITEMS[itemId];
    if (!item) return;

    setEquipment((prev) => ({
      ...prev,
      [item.type]: itemId,
    }));
  };

  const unequipItem = (slot: keyof Equipment) => {
    setEquipment((prev) => ({
      ...prev,
      [slot]: null,
    }));
  };

  // Calculate total stats including equipment
  const totalStats = (() => {
    let atk = stats.baseAtk;
    let def = stats.baseDef;
    let hp = stats.baseHp;
    let spd = GAME_CONFIG.BASE_SPEED;

    Object.values(equipment).forEach((id) => {
      if (id && ITEMS[id] && ITEMS[id].stats) {
        const itemStats = ITEMS[id].stats!;
        if (itemStats.atk) atk += itemStats.atk;
        if (itemStats.def) def += itemStats.def;
        if (itemStats.hp) hp += itemStats.hp;
        if (itemStats.spd) spd += itemStats.spd;
      }
    });

    return { atk, def, hp, spd };
  })();

  return (
    <GameContext.Provider
      value={{
        stats,
        inventory,
        equipment,
        controlMode,
        setControlMode,
        equipItem,
        unequipItem,
        gainXp,
        gainGold,
        totalStats,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

