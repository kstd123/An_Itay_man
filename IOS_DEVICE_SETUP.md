# 📱 iOS 真机运行指南

本指南将帮助您在 iOS 真机上运行 "An Italian Veteran" 游戏。

---

## 📋 前置要求

### 1. 系统要求
- ✅ **macOS** 系统（iOS 开发需要）
- ✅ **Xcode** 最新版本（从 App Store 安装）
- ✅ **Node.js** >= 20.19.2（已安装）
- ✅ **iOS 设备**（iPhone/iPad）
- ✅ **USB 数据线** 连接设备

### 2. 开发者账号
- **免费账号**：可以使用，但需要信任开发者证书
- **付费账号**（推荐）：$99/年，可以直接安装到设备

---

## 🚀 快速开始（3 种方式）

### 方式 1: Expo Go（最简单，推荐新手）

**优点**：无需编译，快速测试  
**缺点**：某些原生功能可能受限

```bash
# 1. 确保设备连接到同一 WiFi
# 2. 在设备上安装 Expo Go（App Store 搜索 "Expo Go"）

# 3. 启动开发服务器
npm start

# 4. 扫描终端显示的二维码，或按 'i' 键在 iOS 模拟器中打开
```

**注意**：Expo Go 可能不完全支持 `expo-sensors`，如果重力感应不工作，请使用方式 2 或 3。

---

### 方式 2: Expo Development Build（推荐）

**优点**：支持所有原生功能，包括重力感应  
**缺点**：需要首次编译

```bash
# 1. 确保已安装依赖
npm install

# 2. 生成原生项目（如果还没有）
npx expo prebuild

# 3. 在 iOS 设备上构建并运行
npx expo run:ios --device
```

**首次运行**：
- Xcode 会自动打开
- 选择您的设备（确保设备已连接并解锁）
- 等待编译完成（可能需要 5-10 分钟）
- 应用会自动安装到设备

---

### 方式 3: Xcode 直接运行（最灵活）

**优点**：完全控制，可以调试原生代码  
**缺点**：需要熟悉 Xcode

```bash
# 1. 确保原生项目已生成
npx expo prebuild

# 2. 打开 Xcode 项目
open ios/source.xcworkspace

# 3. 在 Xcode 中：
#    - 选择您的设备（顶部设备选择器）
#    - 点击运行按钮（▶️）或按 Cmd+R
#    - 等待编译和安装
```

---

## 🔧 详细步骤（方式 2 - 推荐）

### 步骤 1: 准备工作

```bash
# 进入项目目录
cd /Users/ljx/An-Italian-veteran

# 确保所有依赖已安装
npm install

# 检查 iOS 目录是否存在
ls ios/
```

如果 `ios/` 目录不存在，运行：
```bash
npx expo prebuild
```

### 步骤 2: 连接 iOS 设备

1. **使用 USB 连接** iPhone/iPad 到 Mac
2. **解锁设备** 并信任此电脑（如果提示）
3. **在设备上**：设置 → 通用 → VPN与设备管理 → 信任开发者（首次需要）

### 步骤 3: 配置开发者证书

#### 选项 A: 使用免费 Apple ID

1. 打开 Xcode
2. 菜单：`Xcode` → `Settings` → `Accounts`
3. 点击 `+` 添加您的 Apple ID
4. 选择您的账号，点击 `Download Manual Profiles`

#### 选项 B: 使用付费开发者账号

1. 在 Xcode 中登录您的开发者账号
2. 在项目设置中选择 Team

### 步骤 4: 配置 Bundle Identifier

```bash
# 编辑 app.json，确保 bundleIdentifier 唯一
# 例如：com.yourname.italianveteran
```

或者直接在 Xcode 中修改：
1. 打开 `ios/source.xcworkspace`
2. 选择项目 `source`
3. 在 `Signing & Capabilities` 中修改 `Bundle Identifier`

### 步骤 5: 运行到设备

```bash
# 方式 A: 使用 Expo CLI（推荐）
npx expo run:ios --device

# 方式 B: 指定设备
npx expo run:ios --device "Your iPhone Name"
```

**或者使用 Xcode**：
```bash
open ios/source.xcworkspace
# 然后在 Xcode 中选择设备并运行
```

---

## ⚙️ 常见问题解决

### 问题 1: "No devices found"

**解决方案**：
```bash
# 1. 检查设备是否连接
xcrun xctrace list devices

# 2. 确保设备已解锁并信任此电脑
# 3. 尝试重新连接 USB 线
# 4. 在 Xcode 中：Window → Devices and Simulators，检查设备状态
```

### 问题 2: "Signing for 'source' requires a development team"

**解决方案**：
1. 打开 `ios/source.xcworkspace` 在 Xcode 中
2. 选择项目 `source`（左侧）
3. 选择 Target `source`
4. 在 `Signing & Capabilities` 标签：
   - 勾选 `Automatically manage signing`
   - 选择您的 Team（Apple ID）

### 问题 3: "Could not launch 'source'"

**解决方案**：
```bash
# 1. 清理构建缓存
cd ios
rm -rf build
pod install
cd ..

# 2. 在 Xcode 中：Product → Clean Build Folder (Shift+Cmd+K)
# 3. 重新运行
```

### 问题 4: 重力感应不工作

**检查清单**：
- ✅ 确保使用方式 2 或 3（不是 Expo Go）
- ✅ 在真机上测试（模拟器不支持加速度计）
- ✅ 检查设备是否支持加速度计（所有现代 iPhone/iPad 都支持）
- ✅ 查看控制台是否有错误信息

**调试代码**：
```bash
# 在终端查看日志
npx expo start --ios

# 或在 Xcode 中查看控制台输出
```

### 问题 5: "Metro bundler" 连接失败

**解决方案**：
```bash
# 1. 确保设备和 Mac 在同一 WiFi 网络
# 2. 检查防火墙设置
# 3. 尝试使用 USB 连接（Expo 支持 USB 调试）

# 使用 USB 连接
npx expo start --tunnel
```

### 问题 6: Pod 安装失败

**解决方案**：
```bash
cd ios
export LANG=en_US.UTF-8
rm -rf Pods Podfile.lock
pod install --repo-update
cd ..
```

---

## 🔐 权限配置

### 加速度计权限

iOS 的加速度计**不需要特殊权限**，但确保：

1. **Info.plist** 已正确配置（已自动生成）
2. **设备支持**：所有 iPhone/iPad 都支持
3. **应用权限**：首次运行时系统会自动处理

### 检查权限

如果重力感应不工作，检查：
```bash
# 查看 Info.plist
cat ios/source/Info.plist | grep -i motion
```

---

## 📱 设备设置

### 在设备上允许开发者应用

1. **首次安装后**：
   - 设置 → 通用 → VPN与设备管理
   - 找到您的开发者证书
   - 点击 "信任 [开发者名称]"

2. **如果应用无法打开**：
   - 删除应用
   - 重新安装
   - 再次信任证书

---

## 🎮 测试重力感应

安装成功后：

1. **启动游戏**
2. **倾斜设备左右**，角色应该移动
3. **触摸屏幕**，角色应该跳跃
4. **查看控制台**，确认没有错误

### 调试重力感应

在 `App.tsx` 中，我们已经添加了日志：
```javascript
console.warn('Accelerometer not available, using touch controls');
```

如果看到这个警告，说明加速度计不可用。

---

## 🚀 性能优化建议

### 开发模式
```bash
# 使用开发构建（包含调试工具）
npx expo run:ios --device --configuration Debug
```

### 发布模式
```bash
# 使用发布构建（性能更好）
npx expo run:ios --device --configuration Release
```

---

## 📝 快速命令参考

```bash
# 查看连接的设备
xcrun xctrace list devices

# 清理并重新构建
npm run clean
npx expo prebuild
npx expo run:ios --device

# 仅重新安装 Pods
cd ios && pod install && cd ..

# 查看日志
npx expo start --ios
```

---

## ✅ 验证清单

运行前检查：

- [ ] Node.js 已安装
- [ ] 所有依赖已安装 (`npm install`)
- [ ] iOS 目录存在 (`ios/`)
- [ ] Xcode 已安装并打开过
- [ ] iOS 设备已连接并解锁
- [ ] 设备已信任此电脑
- [ ] Bundle Identifier 已配置
- [ ] 开发者证书已配置

---

## 🆘 获取帮助

如果遇到问题：

1. **查看错误信息**：复制完整的错误信息
2. **检查日志**：在 Xcode 控制台查看详细日志
3. **清理重建**：运行 `npm run clean` 然后重新构建
4. **检查 Expo 文档**：https://docs.expo.dev/

---

## 📚 相关文档

- [Expo 开发构建文档](https://docs.expo.dev/development/build/)
- [iOS 真机调试指南](https://reactnative.dev/docs/running-on-device)
- [Xcode 使用指南](https://developer.apple.com/xcode/)

---

**祝您游戏愉快！** 🎮

*最后更新: 2025-11-21*

