
export type ItemType = 'weapon' | 'armor' | 'accessory' | 'consumable';

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  stats?: {
    atk?: number; // Attack
    def?: number; // Defense
    hp?: number;  // Health Bonus
    spd?: number; // Speed Bonus
  };
  icon: string; // Emoji or image path name (simplifying to Emoji for now)
  price: number;
}

export const ITEMS: Record<string, Item> = {
  'weapon_01': {
    id: 'weapon_01',
    name: 'Rusty Pistol',
    type: 'weapon',
    rarity: 'common',
    description: 'An old reliable sidearm. Better than nothing.',
    stats: { atk: 5 },
    icon: '🔫',
    price: 100
  },
  'weapon_02': {
    id: 'weapon_02',
    name: 'Standard Rifle',
    type: 'weapon',
    rarity: 'rare',
    description: 'Standard issue infantry rifle. Good range.',
    stats: { atk: 15, spd: -1 },
    icon: '🌭', // Using hotdog as placeholder or actual rifle emoji if supported 🗡️/🔫
    price: 500
  },
  'armor_01': {
    id: 'armor_01',
    name: 'Leather Jacket',
    type: 'armor',
    rarity: 'common',
    description: 'Provides minimal protection against scratches.',
    stats: { def: 3 },
    icon: '🧥',
    price: 50
  },
  'armor_02': {
    id: 'armor_02',
    name: 'Tactical Vest',
    type: 'armor',
    rarity: 'rare',
    description: 'Military grade ballistic vest.',
    stats: { def: 10, hp: 20 },
    icon: '🦺',
    price: 400
  },
  'acc_01': {
    id: 'acc_01',
    name: 'Dog Tags',
    type: 'accessory',
    rarity: 'common',
    description: 'Reminders of the fallen. Increases morale.',
    stats: { hp: 10 },
    icon: '🏷️',
    price: 20
  }
};

export const INITIAL_INVENTORY: string[] = ['weapon_01', 'armor_01'];

