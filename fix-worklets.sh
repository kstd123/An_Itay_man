#!/bin/bash

# Worklets 版本不匹配快速修复脚本
# 使用方法: chmod +x fix-worklets.sh && ./fix-worklets.sh

echo "======================================"
echo "Worklets 版本不匹配修复脚本"
echo "======================================"
echo ""

# 设置正确的编码
export LANG=en_US.UTF-8

# 获取项目根目录
PROJECT_DIR="/Users/ljx/An-Italian-veteran"
cd "$PROJECT_DIR"

echo "📍 当前目录: $(pwd)"
echo ""

# 检查 iOS 目录是否存在
if [ ! -d "ios" ]; then
    echo "⚠️  检测到 iOS 目录不存在！"
    echo "    需要先运行: npx expo prebuild"
    echo ""
    echo "是否自动运行 expo prebuild? (y/n)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        echo "🔄 正在运行 expo prebuild..."
        npx expo prebuild
        if [ $? -ne 0 ]; then
            echo "❌ expo prebuild 失败！"
            exit 1
        fi
        echo "✅ 原生项目已生成"
    else
        echo "❌ 无法继续，请先生成 iOS 项目"
        echo "   运行: npx expo prebuild"
        exit 1
    fi
fi

# 步骤 1: 清理 iOS 缓存
echo "🧹 步骤 1/6: 清理 iOS 缓存..."
rm -rf ios/Pods
rm -rf ios/build
rm -rf ios/Podfile.lock
echo "✅ iOS 缓存已清理"
echo ""

# 步骤 2: 清理 Node 模块
echo "🧹 步骤 2/6: 清理 Node 模块..."
rm -rf node_modules
rm -rf package-lock.json
echo "✅ Node 模块已清理"
echo ""

# 步骤 3: 清理缓存
echo "🧹 步骤 3/6: 清理各种缓存..."
npm cache clean --force 2>/dev/null || true
rm -rf $TMPDIR/metro-* 2>/dev/null || true
rm -rf $TMPDIR/haste-map-* 2>/dev/null || true
echo "✅ 缓存已清理"
echo ""

# 步骤 4: 重新安装 Node 依赖
echo "📦 步骤 4/6: 重新安装 Node 依赖..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ npm install 失败！"
    exit 1
fi
echo "✅ Node 依赖已安装"
echo ""

# 步骤 5: 重新安装 Pods
echo "📦 步骤 5/6: 重新安装 iOS Pods..."
cd ios
pod install --repo-update
if [ $? -ne 0 ]; then
    echo "❌ pod install 失败！"
    echo "💡 提示: 请检查 Xcode 和 CocoaPods 是否正确安装"
    exit 1
fi
cd ..
echo "✅ iOS Pods 已安装"
echo ""

# 步骤 6: 验证版本
echo "🔍 步骤 6/6: 验证 Worklets 版本..."
echo ""
echo "JavaScript 端版本:"
npm list react-native-worklets 2>/dev/null | grep react-native-worklets || echo "未找到直接依赖"
echo ""
echo "原生端版本 (Podfile.lock):"
cat ios/Podfile.lock | grep -A 2 "RNWorklets" || echo "未找到"
echo ""

echo "======================================"
echo "✨ 修复完成！"
echo "======================================"
echo ""
echo "📱 下一步操作:"
echo "   1. 方式一（推荐）: 运行 'npx expo run:ios'"
echo "   2. 方式二: 打开 Xcode，清理构建文件夹并运行"
echo ""
echo "💡 如果问题仍然存在:"
echo "   - 查看 WORKLETS_ERROR_FIX.md 文档"
echo "   - 尝试重启 Mac"
echo "   - 尝试关闭并重新打开终端"
echo ""

