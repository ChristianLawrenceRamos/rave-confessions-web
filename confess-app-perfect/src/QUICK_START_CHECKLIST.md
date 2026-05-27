# ✅ Quick Start Checklist for Cursor

Use this checklist to transfer the Confess app to Cursor and get it running.

## Step 1: Create New Project

```bash
npm create vite@latest confess-app -- --template react-ts
cd confess-app
```

- [ ] Project created
- [ ] Navigated into project directory

## Step 2: Copy Files

Copy all files from this project maintaining the structure:

### Core Files (4 files)
- [ ] `/App.tsx` → `/src/App.tsx`
- [ ] `/styles/globals.css` → `/src/styles/globals.css`
- [ ] `/figma-prompt.md` → `/figma-prompt.md`
- [ ] `/guidelines/Guidelines.md` → `/guidelines/Guidelines.md`

### Main Components (14 files)
Copy `/components/` directory to `/src/components/`:
- [ ] `app-header.tsx`
- [ ] `bottom-navigation.tsx`
- [ ] `category-chips.tsx`
- [ ] `compose-modal.tsx`
- [ ] `confession-card.tsx`
- [ ] `swipeable-confession-card.tsx`
- [ ] `daily-banner.tsx`
- [ ] `event-chip.tsx`
- [ ] `filter-modal.tsx`
- [ ] `pre-confession-card.tsx`
- [ ] `search-modal.tsx`
- [ ] `streak-pill.tsx`
- [ ] `venue-scope-toggle.tsx`
- [ ] `voice-player.tsx`

### Pages (5 files)
Copy `/components/pages/` to `/src/components/pages/`:
- [ ] `daily-page.tsx`
- [ ] `calendar-page.tsx`
- [ ] `demon-page.tsx`
- [ ] `archive-page.tsx`
- [ ] `profile-page.tsx`

### UI Components (50 files)
Copy `/components/ui/` to `/src/components/ui/`:
- [ ] All 50 Shadcn component files
- [ ] `use-mobile.ts`
- [ ] `utils.ts`

### System Components (1 file)
Copy `/components/figma/` to `/src/components/figma/`:
- [ ] `ImageWithFallback.tsx`

## Step 3: Update Import Paths

If you placed files in `/src/`, you may need to update imports:
- [ ] Open `/src/App.tsx`
- [ ] Verify all imports start with `./components/...`
- [ ] Check that `globals.css` import is correct

## Step 4: Configure Vite

Create or update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- [ ] File created/updated
- [ ] Tailwind plugin added

## Step 5: Update main.tsx

Update `/src/main.tsx` to import globals.css:

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] File updated
- [ ] globals.css import added

## Step 6: Install Dependencies

**Option A - All at once (Recommended):**
```bash
npm install tailwindcss@next @tailwindcss/vite@next lucide-react sonner@2.0.3 class-variance-authority clsx tailwind-merge date-fns react-day-picker @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip vaul recharts embla-carousel-react input-otp next-themes react-resizable-panels
```

**Option B - Step by step:**
See [DEPENDENCIES.md](./DEPENDENCIES.md) for grouped install commands

- [ ] Dependencies installed
- [ ] No errors in terminal

## Step 7: Install Dev Dependencies

```bash
npm install -D @types/node
```

- [ ] Dev dependencies installed

## Step 8: Run the App

```bash
npm run dev
```

- [ ] Server started
- [ ] No compilation errors
- [ ] Open browser to localhost (usually http://localhost:5173)

## Step 9: Verify Everything Works

Open the app in your browser and test:

### Visual Checks
- [ ] App loads without errors
- [ ] Purple theme (#6D28D9) is visible
- [ ] Bottom navigation shows 5 tabs
- [ ] Header shows logo and icons

### Functionality Checks
- [ ] Click between tabs (Daily, Calendar, Home, Demon, Profile)
- [ ] Click "+" button to open compose modal
- [ ] Try recording voice (should see waveform)
- [ ] Swipe confession cards left/right
- [ ] Click heart/heartcrack icons to vote
- [ ] Toggle venue scope (Inside/Outside venue)
- [ ] Open search modal (magnifying glass icon)
- [ ] Open filter modal (funnel icon)
- [ ] Open archive page (folder icon)

### No Console Errors
- [ ] Open browser DevTools (F12)
- [ ] Check Console tab for errors
- [ ] Verify no red error messages

## Step 10: Success! 🎉

If all checks pass, your Confess app is fully set up and running!

---

## Common Issues & Fixes

### Issue: "Cannot find module 'lucide-react'"
**Fix:** Install lucide-react
```bash
npm install lucide-react
```

### Issue: "Cannot find module '@tailwindcss/vite'"
**Fix:** Install Tailwind v4 alpha
```bash
npm install tailwindcss@next @tailwindcss/vite@next
```

### Issue: Imports not working
**Fix:** Check that all files are in `/src/` directory and imports include proper paths

### Issue: Styles not applying
**Fix:** Verify `globals.css` is imported in `main.tsx`

### Issue: TypeScript errors
**Fix:** Install type definitions
```bash
npm install -D @types/node @types/react @types/react-dom
```

### Issue: Voice recording not working
**Fix:** Make sure you're using HTTPS or localhost (HTTP won't work for MediaRecorder API)

---

## Next Steps After Setup

Once everything is working:

1. **Explore the App**
   - Test all features and pages
   - Try different screen sizes (responsive design)
   - Test during 3-4 AM for Demon Hours mode

2. **Read Documentation**
   - [EXPORT_TO_CURSOR.md](./EXPORT_TO_CURSOR.md) - Full documentation
   - [figma-prompt.md](./figma-prompt.md) - Original design specs
   - [guidelines/Guidelines.md](./guidelines/Guidelines.md) - Design guidelines

3. **Plan Backend Integration**
   - Set up Supabase project
   - Design database schema
   - Implement authentication
   - Add real API integrations

4. **Customize & Enhance**
   - Add your own features
   - Customize colors/branding
   - Implement real voice effects
   - Connect to event APIs

---

## Getting Help

**In Cursor, you can ask the AI:**
- "Why is [feature] not working?"
- "How do I add [new feature]?"
- "Help me integrate Supabase backend"
- "Explain how [component] works"

**Or paste this checklist and ask:**
- "I'm stuck on step X, can you help?"
- "Walk me through the setup process"

---

**Created:** October 10, 2025  
**For:** Confess App v1.0  
**Total Setup Time:** ~15-30 minutes
