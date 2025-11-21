# Worklets 版本不匹配问题排查文档

## 问题描述
```
ERROR [runtime not ready]: WorkletsError: [Worklets] Mismatch between JavaScript part and native part of Worklets (0.6.1 vs 0.5.1).
```

这个错误表示 JavaScript 端和原生端的 react-native-worklets 版本不一致。

---

## 解决方案一：完全清理并重建（推荐）

### 步骤 1: 停止所有运行的进程
```bash
# 停止 Metro bundler 和所有相关进程
# 在终端按 Ctrl+C 停止运行的进程
# 或者关闭所有运行 Expo/React Native 的终端窗口
```

### 步骤 2: 清理 iOS 缓存
```bash
cd /Users/ljx/An-Italian-veteran

# 删除 iOS pods 和构建缓存
rm -rf ios/Pods
rm -rf ios/build
rm -rf ios/Podfile.lock

# 可选：清理 DerivedData（如果问题仍然存在）
rm -rf ~/Library/Developer/Xcode/DerivedData
```

### 步骤 3: 清理 Node 模块
```bash
cd /Users/ljx/An-Italian-veteran

# 删除 node_modules 和锁文件
rm -rf node_modules
rm -rf package-lock.json

# 清理 npm 缓存
npm cache clean --force
```

### 步骤 4: 清理 Metro 缓存
```bash
# 清理 Metro bundler 缓存
rm -rf $TMPDIR/metro-*
rm -rf $TMPDIR/haste-map-*

# 清理 Expo 缓存
npx expo start -c
# 按 Ctrl+C 停止，只是为了清理缓存
```

### 步骤 5: 重新安装依赖
```bash
cd /Users/ljx/An-Italian-veteran

# 重新安装 Node 依赖
npm install

# 设置正确的编码（重要！）
export LANG=en_US.UTF-8

# 重新安装 iOS pods
cd ios
pod install --repo-update
cd ..
```

### 步骤 6: 重新构建并运行
```bash
# 方式 1: 使用 Expo（推荐）
npx expo run:ios

# 方式 2: 直接使用 Xcode
# 打开 ios/source.xcworkspace
# 在 Xcode 中 Product -> Clean Build Folder (Shift+Cmd+K)
# 然后 Product -> Run (Cmd+R)
```

---

## 解决方案二：使用 Expo Prebuild

如果方案一不起作用，尝试完全重建原生项目：

```bash
cd /Users/ljx/An-Italian-veteran

# 删除原生目录
rm -rf ios
rm -rf android

# 删除 node_modules
rm -rf node_modules
rm -rf package-lock.json

# 重新安装
npm install

# 重新生成原生项目
npx expo prebuild --clean

# 设置编码并安装 pods
export LANG=en_US.UTF-8
cd ios
pod install
cd ..

# 运行
npx expo run:ios
```

---

## 解决方案三：锁定 Worklets 版本

如果问题持续存在，可能需要显式指定 worklets 版本：

### 步骤 1: 检查当前版本
```bash
cd /Users/ljx/An-Italian-veteran

# 查看 react-native-reanimated 版本
npm list react-native-reanimated

# 查看 react-native-worklets 版本
npm list react-native-worklets
```

### 步骤 2: 修改 package.json

在 `package.json` 的 `dependencies` 中添加：

```json
{
  "dependencies": {
    "react-native-reanimated": "~4.1.1",
    "react-native-worklets": "0.6.1"
  },
  "resolutions": {
    "react-native-worklets": "0.6.1"
  }
}
```

### 步骤 3: 重新安装
```bash
# 删除依赖
rm -rf node_modules package-lock.json

# 重新安装
npm install

# 重新安装 pods
export LANG=en_US.UTF-8
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..

# 运行
npx expo run:ios
```

---

## 解决方案四：降级 Reanimated

如果上述方案都不行，可以尝试降级到稳定版本：

### 修改 package.json
```json
{
  "dependencies": {
    "react-native-reanimated": "3.6.0"
  }
}
```

### 重新安装
```bash
rm -rf node_modules package-lock.json ios/Pods ios/Podfile.lock
npm install
export LANG=en_US.UTF-8
cd ios && pod install && cd ..
npx expo run:ios
```

---

## 排查检查清单

在尝试上述方案前，请确认：

- [ ] 已停止所有运行的 Metro bundler 和 Expo 进程
- [ ] 已关闭 Xcode（如果打开）
- [ ] 已关闭 iOS 模拟器
- [ ] Node 版本 >= 20.19.2（运行 `node -v` 检查）
- [ ] 没有其他项目在使用相同的端口
- [ ] 网络连接正常（需要下载依赖）

---

## 验证步骤

成功构建后，验证版本是否匹配：

### 在终端中运行
```bash
# 检查 JavaScript 端版本
cd /Users/ljx/An-Italian-veteran
npm list react-native-worklets

# 检查 Podfile.lock 中的版本
cat ios/Podfile.lock | grep -A 2 "RNWorklets"
```

两者版本应该一致。

---

## 常见问题

### Q1: pod install 报编码错误
```bash
# 设置正确的编码
export LANG=en_US.UTF-8
# 或者将以下内容添加到 ~/.zshrc 或 ~/.bash_profile
echo 'export LANG=en_US.UTF-8' >> ~/.zshrc
source ~/.zshrc
```

### Q2: npm install 报权限错误
```bash
# 清理 npm 缓存
sudo npm cache clean --force

# 修复权限
sudo chown -R $(whoami) ~/.npm
```

### Q3: Xcode 构建失败
```bash
# 在 Xcode 中
# Product -> Clean Build Folder (Shift+Cmd+K)
# 然后关闭 Xcode
# 删除 DerivedData
rm -rf ~/Library/Developer/Xcode/DerivedData
# 重新打开项目
```

### Q4: 模拟器无法启动
```bash
# 重置模拟器
xcrun simctl erase all

# 或者打开模拟器应用
# Device -> Erase All Content and Settings
```

---

## 终极方案：重新创建项目

如果所有方案都失败，考虑重新创建项目：

```bash
# 1. 备份 src 目录和配置文件
cp -r src ~/Desktop/src-backup
cp package.json ~/Desktop/package.json.backup
cp tsconfig.json ~/Desktop/tsconfig.json.backup
cp tailwind.config.js ~/Desktop/tailwind.config.js.backup

# 2. 创建新项目
cd ~/
npx create-expo-app@latest new-italian-veteran

# 3. 复制代码和配置
cd new-italian-veteran
rm -rf src
cp -r ~/Desktop/src-backup src
# 手动合并 package.json 的依赖

# 4. 安装依赖并运行
npm install
npx expo prebuild
npx expo run:ios
```

---

## 需要帮助？

如果问题仍然存在，请提供以下信息：

1. Node 版本：`node -v`
2. npm 版本：`npm -v`
3. Expo 版本：`npx expo --version`
4. 系统版本：`sw_vers`
5. 执行了哪些步骤
6. 完整的错误日志

---

**最后更新**: 2025-11-21

