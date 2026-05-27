# Confess App - Figma AI Generation Prompt

## 🎯 **Project Brief**
Create mobile UI designs for "Confess" - an anonymous confession sharing app with dating app aesthetics (think Hinge meets Reddit confessions).

## 📱 **Core Concept**
- Anonymous confession platform with gamified elements
- Daily confession system with streak tracking  
- Special "Demon Hours" (3-4 AM) unlimited posting mode
- Poop streak tracking as humorous gamification
- Auto-moderation with user choice to keep/delete flagged content

## 🎨 **Design System**

### Brand Colors
```
Primary Purple: #6D28D9
Background: #FAFAFB  
Surface: #FFFFFF
Text Primary: #111827
Text Secondary: #6B7280
Success: #16A34A
Danger: #DC2626
Demon Hours: #0B0217 to #000000 (gradient)
```

### Typography
- Font: Inter (300, 400, 500, 600, 700 weights)
- Consistent with modern mobile apps

### Layout Rules
- 390px width (iPhone 14 Pro viewport)
- 44px minimum touch targets
- 16px standard spacing, 8px tight spacing
- 20px border radius for cards, 8px for buttons
- WCAG AA contrast compliance

## 📄 **Screens to Design**

### 1. Home Feed
**Layout:**
- Header: Logo "confess 🎭" (gradient text) + icons (Calendar, Search, Filter, Profile)
- Segmented control: [All] [Daily] [🕯️ Demon] (glowing when active)
- Horizontal category chips: All, Relationships, Work, Mental Health, etc.
- Filter bar: Search + Filter buttons
- View toggle: [Cards] [List]
- Confession cards with voting buttons (heart/heartcrack)
- FAB (floating action button) bottom-right
- Bottom nav: Home, Daily, Demon, Archive, Profile

### 2. Daily Confession Page
**Layout:**
- Header: "Daily Confession" 
- Status banner: streak counter 🔥, credits available, completion status
- Daily confession feed
- Same navigation structure

### 3. Demon Hours (Dark Mode)
**Layout:**
- Dark gradient background (#0B0217 to #000000)
- Glowing candle icon 🕯️ with animation
- "Demon Hours" title + countdown timer
- Dark-themed confession cards
- All other elements adapted to dark theme

### 4. Archive Calendar
**Layout:**
- Month navigation with arrows
- 7×6 calendar grid
- Days with confession indicators (📝 badges + counts)
- Highlighted today
- Tap interaction shows day's confessions

### 5. Profile Stats
**Layout:**
- Stats grid (3 columns): Daily Streak 🔥, Poop Streak 💩, Available Posts 📝
- Settings toggles: Daily Reminders, Demon Hours, Show Poop Badge
- Account section

### 6. Compose Modal
**Layout:**
- Bottom sheet modal
- Category selector (chip design)
- Large text area "I confess..."
- Character counter (0/1000)
- Post button

## 🎯 **Key UI Components**

### Confession Cards
- Normal: white background, subtle shadow
- Daily: ✨ Daily badge, purple accent
- Demon: 🕯️ Demon Hours badge, dark theme
- Auto-moderated: warning bar with Keep/Delete buttons

### Voting System
- Heart (like) - green when active
- HeartCrack (dislike) - red when active
- Vote count display

### Category Chips
- Pill shape, horizontal scroll
- Active: purple background, white text
- Inactive: gray border, dark text

### Bottom Navigation
- 5 tabs with backdrop blur
- Active state: purple highlight
- Demon tab: orange glow when active during hours

## 🎪 **Special Features to Highlight**

1. **Demon Hours Transformation**
   - Entire app shifts to dark theme 3-4 AM
   - Candle animations and mystical UI elements
   - Unlimited posting indicator

2. **Streak Gamification**
   - Fire icons for daily streaks
   - Poop emoji streak counter (playful element)
   - Visual progress indicators

3. **Auto-Moderation UX**
   - Gentle warning bars for flagged content
   - User choice: Keep or Delete
   - No harsh penalties, just friendly nudges

## 📐 **Technical Specifications**

### Export Settings
- Format: PNG, high resolution
- Dimensions: 390px width (mobile first)
- Include light and dark variants where applicable
- Separate file for each major screen

### Accessibility
- 44px minimum touch targets
- High contrast ratios
- Clear visual hierarchy
- Readable font sizes (minimum 16px)

## 🎨 **Design Inspiration**
- Hinge: Clean, dating app aesthetics
- Reddit: Community-driven content feel
- Instagram: Familiar social patterns
- Spotify: Dark mode execution
- Duolingo: Gamification elements

## 📱 **Interaction Notes**
- Smooth animations and transitions
- Pull-to-refresh on feeds
- Swipe gestures for navigation
- Haptic feedback for voting
- Progressive disclosure for settings

---

**Deliverables:** 6-10 PNG files showing each major screen in both light and dark themes where applicable, designed at 390px width with modern mobile UI patterns.