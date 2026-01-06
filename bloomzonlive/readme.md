# 🎥 Bloomzon Live Streaming Services

This section enables users to **share videos and audio in real-time**, powered by **[Agora.io](https://www.agora.io/en/)**.  
It supports **live broadcasting**, **voice calls**, and **video calls** for seamless communication.

---

## 🚀 Setup Guide

### 1. Get Your Agora App ID
- Sign in to your [Agora Console](https://console.agora.io/).
- Create a new project.
- Copy your **App ID** from the project dashboard.

Then, in your project’s **`.env`** file (or environment settings), set:

```bash
EXPO_PUBLIC_AGORA_APP_ID=your-agora-app-id-here
````

> ⚠️ The prefix `EXPO_PUBLIC_` is required for Expo to expose environment variables at runtime.

---

## 🧩 Important Notes

* This feature **cannot run on the Expo Go app** because it uses **native modules** (`react-native-agora`) that are not included in Expo Go.
* You must either:

  * Create a **Development Build** using **EAS**, or
  * **Prebuild / Eject** your Expo app to the bare workflow.

---

## 🛠️ How to Run the App

### Option 1: EAS Development Build (Recommended)

This is the easiest way to test native modules like Agora:

```bash
eas build --profile development --platform ios
eas build --profile development --platform android
```

Then install the `.apk` or `.ipa` file on your device and run:

```bash
npx expo start --dev-client
```

This will launch your custom Expo development client with live reloading.

---

### Option 2: Run Locally (Bare Workflow)

If you have ejected or prebuilt your app:

```bash
npx expo prebuild
npx expo run:ios
npx expo run:android
```

This builds and runs the native project directly on your local emulator or device.

---

## 🧠 Summary

| Action              | Command                                                  |
| ------------------- | -------------------------------------------------------- |
| Set Agora App ID    | `EXPO_PUBLIC_AGORA_APP_ID=your-id`                       |
| Start Dev Client    | `npx expo start --dev-client`                            |
| Build Dev App (EAS) | `eas build --profile development --platform ios/android` |
| Run Locally         | `eas build --profile development --platform ios/android --local`             |
| Not Supported       | Expo Go app ❌                                            |

---

## 💡 Tip

If you’re testing on real devices, make sure you grant:

* 🎤 Microphone permissions
* 📹 Camera permissions

in your app manifest and system settings.

---

**Happy Coding! 🎉**
Bringing real-time video and audio streaming to Bloomzon powered by Agora.

