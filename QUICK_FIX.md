# 🚀 Worklets 错误快速修复指南

## ⚠️ 特别提示：iOS 目录缺失

如果您的 `ios` 目录不存在，先运行：

```bash
cd /Users/ljx/An-Italian-veteran

# 重新生成原生项目
npx expo prebuild

# 设置编码并安装 pods
export LANG=en_US.UTF-8
cd ios
pod install
cd ..

# 运行应用
npx expo run:ios
```

---

## 方法 1: 一键修复脚本（最简单）

⚠️ **注意**: 此脚本需要 `ios` 目录存在。如果目录不存在，请先使用上面的命令重新生成。

```bash
cd /Users/ljx/An-Italian-veteran
./fix-worklets.sh
```

运行完成后：
```bash
npx expo run:ios
```

---

## 方法 2: 手动执行（5 分钟）

### 1️⃣ 停止所有进程
- 按 `Ctrl+C` 停止终端中运行的进程
- 关闭 iOS 模拟器
- 退出 Xcode（如果打开）

### 2️⃣ 在终端执行以下命令

```bash
# 进入项目目录
cd /Users/ljx/An-Italian-veteran

# 设置编码（重要！）
export LANG=en_US.UTF-8

# 清理所有缓存
rm -rf ios/Pods ios/build ios/Podfile.lock
rm -rf node_modules package-lock.json
npm cache clean --force

# 重新安装依赖
npm install

# 重新安装 iOS pods
cd ios
pod install --repo-update
cd ..

# 运行应用
npx expo run:ios
```

### 3️⃣ 等待构建完成 ⏳

第一次构建可能需要 3-5 分钟。

---

## 方法 3: 使用 Xcode（如果终端方式失败）

1. **清理项目**
   ```bash
   cd /Users/ljx/An-Italian-veteran
   export LANG=en_US.UTF-8
   rm -rf ios/Pods ios/Podfile.lock node_modules package-lock.json
   npm install
   cd ios && pod install && cd ..
   ```

2. **打开 Xcode**
   ```bash
   open ios/source.xcworkspace
   ```

3. **在 Xcode 中**
   - 菜单: `Product` → `Clean Build Folder` (或按 `Shift+Cmd+K`)
   - 菜单: `Product` → `Run` (或按 `Cmd+R`)

---

## ⚠️ 常见错误处理

### 错误: "pod install" 报编码错误
```bash
export LANG=en_US.UTF-8
echo 'export LANG=en_US.UTF-8' >> ~/.zshrc
source ~/.zshrc
```

### 错误: "npm install" 很慢或失败
```bash
npm config set registry https://registry.npmmirror.com
npm install
# 恢复默认源
npm config set registry https://registry.npmjs.org
```

### 错误: Xcode 找不到 workspace
```bash
# 确保使用 .xcworkspace 而不是 .xcodeproj
open ios/source.xcworkspace
```

### 错误: 模拟器无法启动
```bash
# 重启模拟器服务
killall Simulator
xcrun simctl shutdown all
xcrun simctl erase all
```

---

## ✅ 验证修复成功

运行以下命令检查版本是否一致：

```bash
# 检查 JS 端版本
npm list react-native-worklets

# 检查原生端版本
cat ios/Podfile.lock | grep -A 2 "RNWorklets"
```

两者应该显示相同版本（例如 0.6.1）。

---

## 🆘 仍然失败？

尝试终极方案 - 完全重建原生项目：

```bash
cd /Users/ljx/An-Italian-veteran

# 删除原生项目
rm -rf ios android

# 清理并重装
rm -rf node_modules package-lock.json
npm install

# 重新生成原生项目
npx expo prebuild --clean

# 安装 pods
export LANG=en_US.UTF-8
cd ios && pod install && cd ..

# 运行
npx expo run:ios
```

---

## 📞 需要更多帮助？

查看详细文档: `WORKLETS_ERROR_FIX.md`

---

**提示**: 
- ⏱️ 整个修复过程大约需要 5-10 分钟
- 🌐 需要稳定的网络连接
- 💾 确保有足够的磁盘空间（至少 5GB）

