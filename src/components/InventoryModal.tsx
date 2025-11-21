import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useGame } from '../context/GameContext';
import { ITEMS, Item } from '../data/items';

interface InventoryModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const InventoryModal = ({ isVisible, onClose }: InventoryModalProps) => {
  if (!isVisible) return null;

  const { stats, inventory, equipment, equipItem, totalStats } = useGame();

  const renderStat = (label: string, value: number, color: string) => (
    <View className="flex-row justify-between items-center w-24">
      <Text className="text-gray-400 text-xs font-bold">{label}</Text>
      <Text className={`text-sm font-bold ${color}`}>{value}</Text>
    </View>
  );

  const renderEquipSlot = (slotName: string, itemId: string | null) => {
    const item = itemId ? ITEMS[itemId] : null;
    return (
      <View className="items-center mb-4">
        <View className="w-16 h-16 bg-gray-800 border border-gray-600 rounded-lg justify-center items-center mb-1">
          <Text className="text-3xl">{item ? item.icon : '🛡️'}</Text>
        </View>
        <Text className="text-gray-500 text-xs uppercase">{slotName}</Text>
        <Text className="text-white text-xs font-bold text-center h-4">
          {item ? item.name : '- Empty -'}
        </Text>
      </View>
    );
  };

  const renderInventoryItem = (itemId: string) => {
    const item = ITEMS[itemId];
    const isEquipped = Object.values(equipment).includes(itemId);
    
    return (
      <TouchableOpacity 
        key={itemId}
        onPress={() => equipItem(itemId)}
        className={`w-[30%] aspect-square bg-gray-800 rounded-lg m-1 justify-center items-center border ${isEquipped ? 'border-green-500' : 'border-gray-700'}`}
      >
        <Text className="text-3xl mb-1">{item.icon}</Text>
        <Text className="text-white text-[10px] text-center px-1" numberOfLines={1}>
          {item.name}
        </Text>
        {isEquipped && (
            <View className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/95 z-50 p-4 justify-center">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-2xl font-bold">BARRACKS</Text>
        <TouchableOpacity onPress={onClose} className="bg-red-600 px-4 py-2 rounded">
          <Text className="text-white font-bold">CLOSE</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Player Stats Header */}
        <View className="bg-gray-900 p-4 rounded-xl mb-6 border border-gray-700">
            <View className="flex-row justify-between items-center mb-4">
                <View>
                    <Text className="text-yellow-500 font-bold text-lg">LVL {stats.level}</Text>
                    <Text className="text-gray-500 text-xs">VETERAN RANK</Text>
                </View>
                <View className="items-end">
                    <Text className="text-white font-bold text-lg">{stats.gold} G</Text>
                    <Text className="text-gray-500 text-xs">FUNDS</Text>
                </View>
            </View>
            
            {/* XP Bar */}
            <View className="w-full h-2 bg-gray-800 rounded-full mb-4 overflow-hidden">
                <View 
                    className="h-full bg-yellow-600" 
                    style={{ width: `${Math.min((stats.xp / stats.maxXp) * 100, 100)}%` }}
                />
            </View>

            {/* Attributes Grid */}
            <View className="flex-row flex-wrap gap-4 justify-between bg-black/30 p-3 rounded-lg">
                {renderStat('ATTACK', totalStats.atk, 'text-red-400')}
                {renderStat('DEFENSE', totalStats.def, 'text-blue-400')}
                {renderStat('HEALTH', totalStats.hp, 'text-green-400')}
                {renderStat('SPEED', totalStats.spd, 'text-white')}
            </View>
        </View>

        {/* Equipment Slots */}
        <View className="flex-row justify-around mb-4">
          {renderEquipSlot('Weapon', equipment.weapon)}
          {renderEquipSlot('Armor', equipment.armor)}
          {renderEquipSlot('Accessory', equipment.accessory)}
        </View>

        {/* Inventory Grid */}
        <Text className="text-white text-xl font-bold mb-3 border-b border-gray-800 pb-2">
            INVENTORY ({inventory.length})
        </Text>
        <View className="flex-row flex-wrap">
          {inventory.map((itemId) => renderInventoryItem(itemId))}
          
          {/* Empty slots visualization */}
          {[...Array(Math.max(0, 9 - inventory.length))].map((_, i) => (
             <View key={`empty-${i}`} className="w-[30%] aspect-square bg-gray-900/50 rounded-lg m-1 border border-gray-800/50" />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default InventoryModal;

