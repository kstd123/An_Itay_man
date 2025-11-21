# ⚡ iOS 真机快速启动

## 🚀 最快方式（一键脚本）

```bash
./run-ios-device.sh
```

脚本会自动：
- ✅ 检查依赖
- ✅ 生成 iOS 项目（如果需要）
- ✅ 检查设备连接
- ✅ 安装 Pods
- ✅ 构建并运行到设备

---

## 📋 手动步骤（3 步）

### 1️⃣ 准备工作
```bash
# 确保依赖已安装
npm install

# 确保 iOS 项目已生成
npx expo prebuild
```

### 2️⃣ 连接设备
- 用 USB 连接 iPhone/iPad 到 Mac
- 解锁设备并信任此电脑

### 3️⃣ 运行
```bash
npx expo run:ios --device
```

---

## ⚠️ 常见问题

### "No devices found"
- 检查 USB 连接
- 确保设备已解锁
- 在 Xcode 中：Window → Devices and Simulators

### "Signing requires a development team"
1. 打开 `ios/source.xcworkspace`
2. 选择项目 → Signing & Capabilities
3. 勾选 "Automatically manage signing"
4. 选择您的 Team

### 重力感应不工作
- ✅ 确保在**真机**上测试（模拟器不支持）
- ✅ 使用 `npx expo run:ios --device`（不是 Expo Go）
- ✅ 检查控制台是否有错误

---

## 📱 设备设置

首次安装后：
1. 设置 → 通用 → VPN与设备管理
2. 信任开发者证书

---

## 📚 详细文档

查看完整指南：`cat IOS_DEVICE_SETUP.md`

---

**提示**：首次构建需要 5-10 分钟，请耐心等待 ⏱️

