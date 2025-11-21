# 🔧 修复 "Device is busy" 错误

## 问题分析

错误信息显示：
```
Device is busy (Waiting to reconnect to iphone56)
xcodebuild: error: Timed out waiting for all destinations
```

这表示设备正在被其他进程占用或连接不稳定。

---

## 🚀 快速修复（按顺序尝试）

### 方法 1: 重启设备连接服务（最有效）

```bash
# 1. 关闭所有 Xcode 窗口
# 2. 在终端运行：
sudo killall -9 com.apple.CoreSimulator.CoreSimulatorService
sudo killall -9 com.apple.AMPDevicesAgent
sudo killall -9 com.apple.AMPDeviceDiscoveryAgent
sudo killall -9 usbmuxd

# 3. 重新启动服务
sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.usbmuxd.plist

# 4. 等待 5 秒，然后重新连接设备
```

### 方法 2: 重新配对设备

1. **断开 USB 连接**
2. **在 Mac 上**：
   ```bash
   # 打开 Xcode
   open -a Xcode
   
   # 菜单：Window → Devices and Simulators
   # 找到您的设备，点击 "Unpair"（如果显示）
   ```

3. **重新连接设备**：
   - 拔掉 USB 线
   - 等待 10 秒
   - 重新插入 USB 线
   - 在设备上选择 "信任此电脑"（如果提示）

4. **在 Xcode 中**：
   - Window → Devices and Simulators
   - 等待设备出现并显示为 "Connected"
   - 如果显示 "Preparing device..."，等待完成

### 方法 3: 重启 Xcode 和相关服务

```bash
# 完全关闭 Xcode
killall Xcode

# 清理 Xcode 缓存
rm -rf ~/Library/Developer/Xcode/DerivedData/*

# 重启 Xcode
open -a Xcode
```

### 方法 4: 检查设备状态

```bash
# 查看设备列表
xcrun xctrace list devices

# 应该看到您的设备显示为 "Connected"
# 如果显示 "Preparing..." 或 "Busy"，等待完成
```

### 方法 5: 使用 Xcode 直接构建（绕过命令行问题）

```bash
# 1. 打开项目
open ios/source.xcworkspace

# 2. 在 Xcode 中：
#    - 选择设备（顶部设备选择器）
#    - 等待设备状态变为 "Ready"
#    - 点击运行按钮（▶️）或按 Cmd+R
```

---

## 🔍 详细排查步骤

### 步骤 1: 检查设备连接

```bash
# 查看所有连接的设备
xcrun xctrace list devices

# 应该看到类似：
# iphone56 (26.2) [00008130-000168203413803A] (Connected)
```

如果设备显示为 "Disconnected" 或 "Busy"：
- 重新插拔 USB 线
- 尝试不同的 USB 端口
- 使用原装 USB 线（非第三方）

### 步骤 2: 检查设备信任状态

在 iPhone 上：
1. 设置 → 通用 → VPN与设备管理
2. 查看是否有未信任的电脑
3. 如果看到您的 Mac，点击并信任

### 步骤 3: 检查 Xcode 设备窗口

1. 打开 Xcode
2. Window → Devices and Simulators (Shift+Cmd+2)
3. 选择您的设备
4. 查看状态：
   - ✅ "Connected" - 正常
   - ⏳ "Preparing device..." - 等待
   - ❌ "Busy" - 需要修复

### 步骤 4: 清理并重建

```bash
cd /Users/ljx/An-Italian-veteran

# 清理构建缓存
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData/*

# 清理 Pods（可选）
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..

# 重新尝试
npx expo run:ios --device
```

---

## ⚡ 一键修复脚本

创建一个修复脚本：

```bash
#!/bin/bash
echo "🔧 修复设备连接问题..."

# 1. 关闭相关进程
echo "1. 关闭相关进程..."
sudo killall -9 com.apple.CoreSimulator.CoreSimulatorService 2>/dev/null
sudo killall -9 com.apple.AMPDevicesAgent 2>/dev/null
sudo killall -9 com.apple.AMPDeviceDiscoveryAgent 2>/dev/null
sudo killall -9 usbmuxd 2>/dev/null
killall Xcode 2>/dev/null

# 2. 等待
echo "2. 等待服务重启..."
sleep 3

# 3. 重启服务
echo "3. 重启服务..."
sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.usbmuxd.plist 2>/dev/null

# 4. 清理缓存
echo "4. 清理缓存..."
rm -rf ~/Library/Developer/Xcode/DerivedData/*

echo ""
echo "✅ 修复完成！"
echo ""
echo "下一步："
echo "1. 重新连接设备（拔掉并重新插入 USB）"
echo "2. 在设备上信任此电脑（如果提示）"
echo "3. 等待 10 秒"
echo "4. 运行: npx expo run:ios --device"
```

---

## 🎯 推荐操作流程

### 立即尝试（按顺序）：

1. **拔掉 USB 线，等待 10 秒，重新插入**
2. **在设备上**：如果提示，选择"信任此电脑"
3. **在终端运行**：
   ```bash
   sudo killall -9 usbmuxd
   sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.usbmuxd.plist
   ```
4. **等待 10 秒**
5. **检查设备**：
   ```bash
   xcrun xctrace list devices
   ```
6. **如果设备显示为 Connected，重新运行**：
   ```bash
   npx expo run:ios --device
   ```

### 如果还是不行：

1. **使用 Xcode 直接构建**：
   ```bash
   open ios/source.xcworkspace
   # 在 Xcode 中选择设备并运行
   ```

2. **或者重启 Mac**（最后手段）

---

## 🔍 其他可能的原因

### 1. 设备正在被其他应用使用
- 关闭 iTunes（如果打开）
- 关闭其他可能连接设备的应用
- 关闭 Finder 中的设备窗口

### 2. USB 连接问题
- 尝试不同的 USB 端口
- 使用原装 USB 线
- 避免使用 USB Hub

### 3. 设备存储空间不足
- 检查设备存储空间
- 删除不需要的应用

### 4. iOS 版本不兼容
- 确保设备 iOS 版本 >= 12.0（根据 Info.plist）
- 更新 Xcode 到最新版本

---

## ✅ 验证修复

修复后，运行：

```bash
# 检查设备状态
xcrun xctrace list devices

# 应该看到：
# iphone56 (26.2) [00008130-000168203413803A] (Connected)
```

如果显示 "Connected"，可以重新尝试构建。

---

## 🆘 仍然失败？

如果所有方法都失败：

1. **使用 Xcode 直接构建**（最可靠）：
   ```bash
   open ios/source.xcworkspace
   ```

2. **检查 Xcode 版本**：
   ```bash
   xcodebuild -version
   ```
   确保是最新版本

3. **查看详细日志**：
   ```bash
   npx expo run:ios --device --verbose
   ```

4. **联系支持**：提供完整的错误日志

---

**提示**：大多数情况下，重新插拔 USB 线和重启 usbmuxd 服务就能解决问题。

