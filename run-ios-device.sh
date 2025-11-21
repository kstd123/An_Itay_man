#!/bin/bash

# iOS 真机运行脚本
# 使用方法: chmod +x run-ios-device.sh && ./run-ios-device.sh

echo "======================================"
echo "🚀 iOS 真机运行脚本"
echo "======================================"
echo ""

# 设置编码
export LANG=en_US.UTF-8

# 进入项目目录
cd "$(dirname "$0")"
PROJECT_DIR=$(pwd)
echo "📍 项目目录: $PROJECT_DIR"
echo ""

# 步骤 1: 检查依赖
echo "📦 步骤 1/5: 检查依赖..."
if [ ! -d "node_modules" ]; then
    echo "⚠️  node_modules 不存在，正在安装..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ npm install 失败！"
        exit 1
    fi
else
    echo "✅ 依赖已安装"
fi
echo ""

# 步骤 2: 检查 iOS 目录
echo "📱 步骤 2/5: 检查 iOS 项目..."
if [ ! -d "ios" ]; then
    echo "⚠️  iOS 目录不存在，正在生成..."
    npx expo prebuild
    if [ $? -ne 0 ]; then
        echo "❌ expo prebuild 失败！"
        exit 1
    fi
else
    echo "✅ iOS 项目已存在"
fi
echo ""

# 步骤 3: 检查连接的设备
echo "🔍 步骤 3/5: 检查连接的设备..."
DEVICES=$(xcrun xctrace list devices 2>/dev/null | grep -i "iphone\|ipad" | grep -v "Simulator" | wc -l | tr -d ' ')

if [ "$DEVICES" -eq "0" ]; then
    echo "⚠️  未检测到连接的 iOS 设备"
    echo ""
    echo "请确保："
    echo "  1. iOS 设备已通过 USB 连接到 Mac"
    echo "  2. 设备已解锁"
    echo "  3. 设备已信任此电脑"
    echo ""
    read -p "是否继续？(y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo "✅ 检测到 $DEVICES 个 iOS 设备"
    xcrun xctrace list devices 2>/dev/null | grep -i "iphone\|ipad" | grep -v "Simulator"
fi
echo ""

# 步骤 4: 安装 Pods（如果需要）
echo "📦 步骤 4/5: 检查 iOS Pods..."
if [ ! -d "ios/Pods" ]; then
    echo "⚠️  Pods 未安装，正在安装..."
    cd ios
    pod install
    if [ $? -ne 0 ]; then
        echo "❌ pod install 失败！"
        exit 1
    fi
    cd ..
else
    echo "✅ Pods 已安装"
fi
echo ""

# 步骤 5: 运行到设备
echo "🚀 步骤 5/5: 构建并运行到设备..."
echo ""
echo "这将："
echo "  - 编译应用"
echo "  - 安装到连接的 iOS 设备"
echo "  - 启动应用"
echo ""
echo "⚠️  首次运行可能需要 5-10 分钟"
echo ""

read -p "是否继续？(y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "已取消"
    exit 0
fi

echo ""
echo "开始构建..."
npx expo run:ios --device

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "✅ 成功！应用已安装到设备"
    echo "======================================"
    echo ""
    echo "如果应用无法打开："
    echo "  1. 在设备上：设置 → 通用 → VPN与设备管理"
    echo "  2. 信任开发者证书"
    echo ""
else
    echo ""
    echo "======================================"
    echo "❌ 构建失败"
    echo "======================================"
    echo ""
    echo "常见问题："
    echo "  1. 检查设备连接"
    echo "  2. 检查开发者证书配置"
    echo "  3. 查看详细文档: cat IOS_DEVICE_SETUP.md"
    echo ""
    exit 1
fi

