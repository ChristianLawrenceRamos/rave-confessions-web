# 🚀 Confess App - Quick Start Guide

## ✅ **Ready to Run!**

The Expo development server is now starting. Here's how to get it on your phone:

### **1. Open on Your Phone (Recommended)**

1. **Install Expo Go** from App Store (iOS) or Google Play (Android)
2. **Scan the QR code** that appears in your terminal
3. **Wait for the app to load** (first time takes ~30 seconds)

### **2. Or Use Simulator**

In the terminal where Expo is running:
- Press **`i`** for iOS Simulator
- Press **`a`** for Android Emulator  
- Press **`w`** for Web (limited functionality)

### **3. Grant Permissions (First Run)**

When prompted, allow:
- ✅ **Microphone** - for voice confessions
- ✅ **Notifications** - for Demon Hours reminders
- ✅ **Location** - for calendar events (optional)

---

## 🧪 **Quick Feature Test (5 minutes)**

### **Navigation Test**
- ✅ Bottom tabs: Daily | Calendar | **Home** | Demon | Profile
- ✅ Each tab loads without errors

### **Home Feed Test**
- ✅ **Venue Toggle**: Switch "Inside the Venue" ↔ "Outside the Venue"
- ✅ **Category Chips**: Scroll horizontally, tap different categories
- ✅ **Swipe Cards**: 
  - Swipe right → ❤️ (like)
  - Swipe left → 💔 (dislike)  
  - Double-tap → ❤️ (like)
- ✅ **Report Button**: Tap flag icon in top-right corner

### **Compose Test**
- ✅ Tap **+** button (bottom-right) to open compose modal
- ✅ **Text Input**: Type a confession
- ✅ **Voice Recording**: Hold the mic button, speak, release
- ✅ **Playback**: Tap play to hear your recording
- ✅ **Submit**: Tap "Post" button

### **Daily Test**
- ✅ Tap **Daily** tab
- ✅ Answer the daily question
- ✅ See "+2 credits unlocked" toast
- ✅ View others' daily confessions

### **Demon Hours Test**
- ✅ Tap **Demon** tab
- ✅ See "Demon Hours closed" message (outside 3-4 AM)
- ✅ Dark theme should be visible
- ✅ Toggle "Notify me" in Profile

### **Calendar Test**
- ✅ Tap **Calendar** tab
- ✅ See calendar grid
- ✅ Tap on dates
- ✅ View events and pre-confessions

### **Profile Test**
- ✅ Tap **Profile** tab
- ✅ See your stats (streak, credits, etc.)
- ✅ Toggle settings switches

---

## 🐛 **If Something Doesn't Work**

### **App Won't Load**
```bash
# Clear everything and restart
rm -rf node_modules .expo .turbo
npm install
npx expo start -c
```

### **Voice Recording Issues**
- Ensure microphone permission is granted
- Test on device (not simulator) for best results

### **Swipe Gestures Not Working**
- Make sure you're on the **Home** tab
- Try swiping on the confession cards
- Double-tap should work too

### **Navigation Issues**
- Restart the app (close Expo Go and reopen)
- Check that all tabs are loading

---

## 🎯 **What You Should See**

### **Visual Design**
- ✅ **Purple theme** (#6D28D9) throughout the app
- ✅ **Clean, minimal design** (Hinge-like aesthetics)
- ✅ **Smooth animations** when swiping cards
- ✅ **Dark theme** on Demon tab (even outside hours)

### **Core Features**
- ✅ **Swipeable confession cards** with Tinder-like interface
- ✅ **Voice recording** with waveform visualization
- ✅ **Category filtering** with 14 merged categories
- ✅ **Daily confession system** with streak tracking
- ✅ **Demon Hours** with dark theme and unlimited posting concept
- ✅ **Auto-confession** replacement ("I confess… I pooped my pants.")

---

## 🚀 **Next Steps (After Testing)**

1. **Backend Integration** - Connect Supabase for real data
2. **TestFlight Build** - Create production build for iOS
3. **App Store Submission** - Add Terms of Service, Privacy Policy
4. **Feature Enhancements** - Add more voice effects, real-time updates

---

## 📱 **Production Build (When Ready)**

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for iOS (TestFlight)
eas build -p ios --profile preview

# Build for Android
eas build -p android --profile preview
```

---

## 🎉 **Success!**

If you can swipe cards, record voice, and navigate between tabs, the app is working perfectly! 

The core functionality is complete and ready for backend integration and App Store submission.

**Questions?** Check the terminal for any error messages and let me know what's not working.
