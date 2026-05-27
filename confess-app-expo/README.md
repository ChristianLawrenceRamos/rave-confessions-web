# Confess App - Expo React Native

A complete mobile confession sharing app built with Expo React Native, featuring voice recording, swipeable cards, Demon Hours, and more.

## Features

- 🎤 **Voice Recording** - Record confessions with audio effects
- 🃏 **Swipeable Cards** - Tinder-like swipe interface
- 🕯️ **Demon Hours** - Unlimited posting from 3-4 AM with dark theme
- 📅 **Calendar Integration** - Events and pre-confession scheduling
- 🔥 **Daily Streaks** - Track daily confession streaks
- 💩 **Poop Streak** - Gamification for auto-confessions
- 🎯 **Category Filtering** - Filter by confession categories
- 📍 **Venue Scope** - Inside/Outside venue toggle
- 🔍 **Search & Filter** - Advanced search functionality
- 👤 **Profile & Stats** - User statistics and settings

## Tech Stack

- **Expo React Native** - Cross-platform mobile development
- **TypeScript** - Type-safe development
- **NativeWind** - Tailwind CSS for React Native
- **React Navigation** - Navigation and routing
- **Expo AV** - Audio recording and playback
- **React Native Gesture Handler** - Swipe gestures
- **React Native Reanimated** - Smooth animations

## Setup

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on device/simulator:**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web (limited functionality)
   npm run web
   ```

## Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # Base UI components
│   ├── pages/           # Page components
│   ├── AppHeader.tsx    # Main header
│   ├── ConfessionCard.tsx
│   ├── SwipeableConfessionCard.tsx
│   ├── ComposeModal.tsx
│   └── ...
├── hooks/               # Custom React hooks
│   ├── useConfessions.ts
│   ├── useStreaks.ts
│   └── useTime.ts
├── lib/                 # Utility functions
│   ├── date.ts
│   ├── demon.ts
│   ├── moderation.ts
│   └── ...
├── types/               # TypeScript type definitions
└── styles/              # Global styles
```

## Key Components

### Core Features

- **ConfessionCard** - Displays individual confessions with voting
- **SwipeableConfessionCard** - Tinder-like swipeable wrapper
- **ComposeModal** - Create new confessions with voice recording
- **VoiceRecorder** - Record audio with waveform visualization
- **VoicePlayer** - Playback with audio effects

### Pages

- **HomePage** - Main feed with swipeable cards
- **DailyPage** - Daily confession feed
- **DemonPage** - Demon Hours feed (3-4 AM)
- **CalendarPage** - Events and scheduling
- **ProfilePage** - User stats and settings

### Special Features

- **Demon Hours** - Automatic dark theme from 3-4 AM with unlimited posting
- **Auto-Confession** - Replaces blocked content with "I confess… I pooped my pants."
- **Poop Streak** - Gamification system for keeping auto-confessions
- **Daily Streaks** - Track consecutive daily confessions

## Configuration

### Environment Variables

Create a `.env` file:
```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Audio Permissions

The app requires microphone permissions for voice recording. These are handled automatically by Expo.

## Development

### Adding New Features

1. Create components in `src/components/`
2. Add types in `src/types/index.ts`
3. Create hooks in `src/hooks/` for state management
4. Add utility functions in `src/lib/`

### Styling

Uses NativeWind (Tailwind CSS for React Native) with custom design tokens:
- Brand colors: `#6D28D9` (purple)
- Demon theme: Dark gradient background
- Mobile-first responsive design

### Testing

- Test on both iOS and Android devices
- Verify voice recording permissions
- Test swipe gestures on physical devices
- Check Demon Hours functionality (3-4 AM)

## Production Build

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## Known Limitations

- Voice effects are UI-only (no actual audio processing)
- Speech-to-text is placeholder (needs API integration)
- Events calendar uses mock data
- Push notifications not implemented
- Backend integration pending (Supabase recommended)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on both platforms
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

---

**Built with ❤️ using Expo React Native**
