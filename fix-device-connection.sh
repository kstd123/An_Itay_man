#!/bin/bash

echo "🔧 修复 iOS 设备连接问题..."
echo ""

# 1. 关闭相关进程
echo "1️⃣ 关闭相关进程..."
sudo killall -9 com.apple.CoreSimulator.CoreSimulatorService 2>/dev/null
sudo killall -9 com.apple.AMPDevicesAgent 2>/dev/null
sudo killall -9 com.apple.AMPDeviceDiscoveryAgent 2>/dev/null
sudo killall -9 usbmuxd 2>/dev/null
killall Xcode 2>/dev/null
echo "✅ 进程已关闭"
echo ""

# 2. 等待
echo "2️⃣ 等待服务重启..."
sleep 3

# 3. 重启 usbmuxd 服务
echo "3️⃣ 重启设备连接服务..."
sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.usbmuxd.plist 2>/dev/null
echo "✅ 服务已重启"
echo ""

# 4. 清理 Xcode 缓存
echo "4️⃣ 清理 Xcode 缓存..."
rm -rf ~/Library/Developer/Xcode/DerivedData/*
echo "✅ 缓存已清理"
echo ""

echo "======================================"
echo "✅ 修复完成！"
echo "======================================"
echo ""
echo "📱 下一步操作："
echo "   1. 拔掉 USB 线，等待 5 秒"
echo "   2. 重新插入 USB 线"
echo "   3. 在设备上：如果提示，选择 '信任此电脑'"
echo "   4. 等待 10 秒让设备连接"
echo "   5. 检查设备状态："
echo "      xcrun xctrace list devices"
echo ""
echo "   6. 如果设备显示为 Connected，运行："
echo "      npx expo run:ios --device"
echo ""
echo "   或者使用 Xcode 直接构建："
echo "      open ios/source.xcworkspace"
echo ""

