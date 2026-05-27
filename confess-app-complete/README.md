# Confess - Anonymous Confession Sharing App

> A mobile-first React app for anonymous confessions with a raver/concert niche focus

## 🎯 What Is This?

**Confess** is a fully-functional frontend web application built with React, TypeScript, and Tailwind CSS. It features:

- 🎤 **Voice Confessions** with recording, speech-to-text, and DJ effects
- 💜 **Venue Scope Toggle** between "Inside the Venue" (raves/concerts) and "Outside" (general life)  
- 🌙 **Demon Hours** (3-4 AM) with dark theme and unlimited posting
- 📅 **Calendar** with nearby events and pre-confession scheduling
- 💬 **Swipeable Cards** with Tinder-like interface
- 🔥 **Streak Tracking** and daily posting limits
- 🎨 **Purple Brand Theme** (#6D28D9)

## 📦 Quick Setup

```bash
# Create new Vite + React + TypeScript project
npm create vite@latest confess-app -- --template react-ts
cd confess-app

# Copy all files from this project into the new project

# Install dependencies (see full list in EXPORT_TO_CURSOR.md)
npm install tailwindcss@next @tailwindcss/vite@next
npm install lucide-react sonner@2.0.3
# ... (see EXPORT_TO_CURSOR.md for complete list)

# Run the app
npm run dev
```

## 📚 Documentation

- **[EXPORT_TO_CURSOR.md](./EXPORT_TO_CURSOR.md)** - Complete setup guide for Cursor
- **[figma-prompt.md](./figma-prompt.md)** - Original design specifications
- **[guidelines/Guidelines.md](./guidelines/Guidelines.md)** - Design guidelines

## 🏗️ Architecture

**Tech Stack:**
- React 18 + TypeScript
- Tailwind CSS v4
- Shadcn/ui Components
- Lucide Icons
- Sonner Toasts

**Project Structure:**
```
/App.tsx                 # Main app with routing
/components/             # All UI components
  /pages/                # Page-level components
  /ui/                   # Shadcn components (50+ files)
/styles/globals.css      # Tailwind config + brand colors
```

## ✨ Key Features

### Implemented ✅
- Voice recording with waveform visualization
- Swipeable confession cards (Tinder-style)
- Category filtering and search
- Venue scope toggle
- Daily posting limits with streak tracking
- Demon Hours detection (3-4 AM)
- Calendar with events
- Archive system
- Profile page with stats
- Toast notifications

### Ready for Backend Integration ⏳
- User authentication (anonymous)
- Confession persistence
- Voice file storage (CDN)
- Real-time voting
- Push notifications
- Event API integration (Songkick/Bandsintown)

## 🎨 Design System

**Brand Colors:**
- Primary: `#6D28D9` (Purple)
- Background: `#FAFAFB` (Light Gray)
- Success: `#16A34A` (Green)
- Danger: `#DC2626` (Red)

**Typography:**
- Font Family: Inter
- Mobile-first: 390px minimum width
- Touch Targets: 44px minimum

**Accessibility:**
- WCAG AA compliant
- Keyboard navigation
- Screen reader friendly

## 🚀 Next Steps

1. **Backend Integration** - Connect to Supabase for data persistence
2. **Voice Effects** - Implement Web Audio API for DJ filters
3. **Event APIs** - Integrate Songkick/Bandsintown
4. **Push Notifications** - Service worker for Demon Hours alerts
5. **Analytics** - Track user engagement
6. **Moderation** - AI-powered content filtering

## 📱 Browser Support

- Chrome/Edge (latest)
- Safari (iOS 14+)
- Firefox (latest)
- **Requires HTTPS** for voice recording

## 🔧 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 License

[Add your license here]

## 🤝 Contributing

[Add contribution guidelines here]

---

**Status:** ✅ Production-ready frontend  
**Version:** 1.0.0  
**Last Updated:** October 10, 2025

For detailed setup instructions, see **[EXPORT_TO_CURSOR.md](./EXPORT_TO_CURSOR.md)**
