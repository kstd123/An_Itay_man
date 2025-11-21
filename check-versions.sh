#!/bin/bash

# Worklets 版本检查脚本
# 使用方法: chmod +x check-versions.sh && ./check-versions.sh

echo "======================================"
echo "🔍 Worklets 版本检查工具"
echo "======================================"
echo ""

# 设置颜色
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PROJECT_DIR="/Users/ljx/An-Italian-veteran"
cd "$PROJECT_DIR"

echo "📍 项目目录: $(pwd)"
echo ""

# 检查系统环境
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🖥️  系统环境"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

echo -n "Node 版本: "
node -v 2>/dev/null || echo -e "${RED}未安装${NC}"

echo -n "npm 版本: "
npm -v 2>/dev/null || echo -e "${RED}未安装${NC}"

echo -n "CocoaPods 版本: "
pod --version 2>/dev/null || echo -e "${RED}未安装${NC}"

echo -n "系统版本: "
sw_vers -productVersion 2>/dev/null || echo "未知"

echo -n "编码设置: "
if [ "$LANG" = "en_US.UTF-8" ]; then
    echo -e "${GREEN}$LANG ✓${NC}"
else
    echo -e "${YELLOW}$LANG ⚠️  (建议: en_US.UTF-8)${NC}"
fi

echo ""

# 检查项目依赖
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📦 项目依赖版本"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ ! -d "node_modules" ]; then
    echo -e "${RED}❌ node_modules 不存在！请运行: npm install${NC}"
else
    echo -e "${GREEN}✓ node_modules 存在${NC}"
fi
echo ""

# React Native Reanimated 版本
echo "📌 react-native-reanimated:"
if [ -f "package.json" ]; then
    REANIMATED_VERSION=$(cat package.json | grep -o '"react-native-reanimated"[^,]*' | grep -o '[0-9].[^"]*')
    if [ -n "$REANIMATED_VERSION" ]; then
        echo "   package.json: $REANIMATED_VERSION"
    else
        echo "   package.json: 未找到"
    fi
fi

if [ -d "node_modules/react-native-reanimated" ]; then
    INSTALLED_VERSION=$(cat node_modules/react-native-reanimated/package.json | grep -o '"version"[^,]*' | head -1 | grep -o '[0-9].[^"]*')
    echo "   已安装: $INSTALLED_VERSION"
else
    echo -e "   ${YELLOW}未安装${NC}"
fi
echo ""

# React Native Worklets 版本
echo "📌 react-native-worklets (关键):"

# JavaScript 端版本
echo "   JavaScript 端:"
if [ -d "node_modules/react-native-worklets" ]; then
    JS_WORKLETS_VERSION=$(cat node_modules/react-native-worklets/package.json | grep -o '"version"[^,]*' | head -1 | grep -o '[0-9].[^"]*')
    echo -e "   ${GREEN}✓${NC} $JS_WORKLETS_VERSION"
else
    echo -e "   ${RED}✗ 未安装${NC}"
    JS_WORKLETS_VERSION=""
fi

# 原生端版本
echo "   原生端 (iOS):"
if [ -f "ios/Podfile.lock" ]; then
    POD_WORKLETS_VERSION=$(cat ios/Podfile.lock | grep "RNWorklets" | head -1 | grep -o '([^)]*' | grep -o '[0-9].[^)]*')
    if [ -n "$POD_WORKLETS_VERSION" ]; then
        echo -e "   ${GREEN}✓${NC} $POD_WORKLETS_VERSION"
    else
        echo -e "   ${YELLOW}未找到${NC}"
    fi
else
    echo -e "   ${RED}✗ Podfile.lock 不存在${NC}"
    POD_WORKLETS_VERSION=""
fi

echo ""

# 版本匹配检查
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ 版本匹配检查"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -n "$JS_WORKLETS_VERSION" ] && [ -n "$POD_WORKLETS_VERSION" ]; then
    if [ "$JS_WORKLETS_VERSION" = "$POD_WORKLETS_VERSION" ]; then
        echo -e "${GREEN}✓ 版本匹配！${NC}"
        echo "  JavaScript: $JS_WORKLETS_VERSION"
        echo "  原生端: $POD_WORKLETS_VERSION"
        echo ""
        echo -e "${GREEN}🎉 没有版本不匹配问题！${NC}"
    else
        echo -e "${RED}✗ 版本不匹配！${NC}"
        echo "  JavaScript: $JS_WORKLETS_VERSION"
        echo "  原生端: $POD_WORKLETS_VERSION"
        echo ""
        echo -e "${YELLOW}⚠️  这就是导致错误的原因！${NC}"
        echo ""
        echo "建议修复方案:"
        echo "  1. 运行自动修复: ./fix-worklets.sh"
        echo "  2. 或查看快速指南: cat QUICK_FIX.md"
    fi
else
    echo -e "${YELLOW}⚠️  无法比较版本（某些依赖未安装）${NC}"
    echo ""
    echo "建议:"
    echo "  1. 确保已运行: npm install"
    echo "  2. 确保已运行: cd ios && pod install"
fi

echo ""

# 检查缓存状态
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🗂️  缓存和构建文件"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

check_exists() {
    if [ -e "$1" ]; then
        echo -e "${GREEN}✓${NC} $1 存在"
    else
        echo -e "${YELLOW}✗${NC} $1 不存在"
    fi
}

check_exists "node_modules"
check_exists "package-lock.json"
check_exists "ios/Pods"
check_exists "ios/Podfile.lock"
check_exists "ios/build"

echo ""

# Metro 缓存
METRO_CACHE_COUNT=$(ls -1 $TMPDIR/metro-* 2>/dev/null | wc -l)
if [ $METRO_CACHE_COUNT -gt 0 ]; then
    echo -e "${YELLOW}⚠️${NC} Metro 缓存存在 ($METRO_CACHE_COUNT 个文件)"
    echo "   建议清理: rm -rf \$TMPDIR/metro-*"
else
    echo -e "${GREEN}✓${NC} Metro 缓存已清理"
fi

echo ""

# 总结和建议
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 总结"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -n "$JS_WORKLETS_VERSION" ] && [ -n "$POD_WORKLETS_VERSION" ] && [ "$JS_WORKLETS_VERSION" = "$POD_WORKLETS_VERSION" ]; then
    echo -e "${GREEN}状态: 正常 ✓${NC}"
    echo ""
    echo "您的项目配置正确，可以直接运行:"
    echo "  npx expo run:ios"
else
    echo -e "${RED}状态: 需要修复 ✗${NC}"
    echo ""
    echo "推荐操作:"
    echo "  1. 运行自动修复脚本:"
    echo "     ${GREEN}./fix-worklets.sh${NC}"
    echo ""
    echo "  2. 或手动修复:"
    echo "     ${GREEN}cat QUICK_FIX.md${NC}"
    echo ""
    echo "  3. 查看详细文档:"
    echo "     ${GREEN}cat WORKLETS_ERROR_FIX.md${NC}"
fi

echo ""
echo "======================================"

