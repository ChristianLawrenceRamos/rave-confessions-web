# Dependencies for Confess App

## Quick Install (Copy & Paste)

```bash
# Core Dependencies
npm install tailwindcss@next @tailwindcss/vite@next
npm install lucide-react
npm install sonner@2.0.3
npm install class-variance-authority clsx tailwind-merge
npm install date-fns
npm install react-day-picker

# Radix UI Components (for Shadcn)
npm install @radix-ui/react-accordion
npm install @radix-ui/react-alert-dialog
npm install @radix-ui/react-avatar
npm install @radix-ui/react-checkbox
npm install @radix-ui/react-collapsible
npm install @radix-ui/react-dialog
npm install @radix-ui/react-dropdown-menu
npm install @radix-ui/react-hover-card
npm install @radix-ui/react-label
npm install @radix-ui/react-menubar
npm install @radix-ui/react-navigation-menu
npm install @radix-ui/react-popover
npm install @radix-ui/react-progress
npm install @radix-ui/react-radio-group
npm install @radix-ui/react-scroll-area
npm install @radix-ui/react-select
npm install @radix-ui/react-separator
npm install @radix-ui/react-slider
npm install @radix-ui/react-slot
npm install @radix-ui/react-switch
npm install @radix-ui/react-tabs
npm install @radix-ui/react-toast
npm install @radix-ui/react-toggle
npm install @radix-ui/react-toggle-group
npm install @radix-ui/react-tooltip

# Additional UI Libraries
npm install vaul
npm install recharts
npm install embla-carousel-react
npm install input-otp
npm install next-themes
npm install react-resizable-panels
```

## Or Install All At Once

```bash
npm install tailwindcss@next @tailwindcss/vite@next lucide-react sonner@2.0.3 class-variance-authority clsx tailwind-merge date-fns react-day-picker @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip vaul recharts embla-carousel-react input-otp next-themes react-resizable-panels
```

## Dev Dependencies

```bash
npm install -D @types/node
npm install -D typescript
npm install -D @vitejs/plugin-react
```

## package.json Example

```json
{
  "name": "confess-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwindcss": "^4.0.0-alpha.25",
    "@tailwindcss/vite": "^4.0.0-alpha.25",
    "lucide-react": "latest",
    "sonner": "2.0.3",
    "class-variance-authority": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest",
    "date-fns": "latest",
    "react-day-picker": "latest",
    "@radix-ui/react-accordion": "latest",
    "@radix-ui/react-alert-dialog": "latest",
    "@radix-ui/react-avatar": "latest",
    "@radix-ui/react-checkbox": "latest",
    "@radix-ui/react-collapsible": "latest",
    "@radix-ui/react-dialog": "latest",
    "@radix-ui/react-dropdown-menu": "latest",
    "@radix-ui/react-hover-card": "latest",
    "@radix-ui/react-label": "latest",
    "@radix-ui/react-menubar": "latest",
    "@radix-ui/react-navigation-menu": "latest",
    "@radix-ui/react-popover": "latest",
    "@radix-ui/react-progress": "latest",
    "@radix-ui/react-radio-group": "latest",
    "@radix-ui/react-scroll-area": "latest",
    "@radix-ui/react-select": "latest",
    "@radix-ui/react-separator": "latest",
    "@radix-ui/react-slider": "latest",
    "@radix-ui/react-slot": "latest",
    "@radix-ui/react-switch": "latest",
    "@radix-ui/react-tabs": "latest",
    "@radix-ui/react-toast": "latest",
    "@radix-ui/react-toggle": "latest",
    "@radix-ui/react-toggle-group": "latest",
    "@radix-ui/react-tooltip": "latest",
    "vaul": "latest",
    "recharts": "latest",
    "embla-carousel-react": "latest",
    "input-otp": "latest",
    "next-themes": "latest",
    "react-resizable-panels": "latest"
  },
  "devDependencies": {
    "@types/node": "latest",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.3",
    "vite": "^5.3.1"
  }
}
```

## What Each Dependency Does

### Core UI
- **tailwindcss** - Utility-first CSS framework (v4)
- **lucide-react** - Icon library (all app icons)
- **sonner** - Toast notification system

### Styling Utilities
- **class-variance-authority** - Component variant handling
- **clsx** - Conditional class names
- **tailwind-merge** - Merge Tailwind classes

### Date Handling
- **date-fns** - Date utility functions
- **react-day-picker** - Calendar component

### Radix UI (Shadcn Foundation)
All `@radix-ui/react-*` packages provide accessible, unstyled components for:
- Modals, dialogs, sheets
- Dropdowns, menus, popovers
- Form inputs (checkbox, radio, select, etc.)
- Navigation components
- Progress bars, sliders
- Tooltips, hover cards
- And more...

### Additional Libraries
- **vaul** - Drawer/bottom sheet component
- **recharts** - Charts library (for stats)
- **embla-carousel-react** - Carousel functionality
- **input-otp** - OTP input fields
- **next-themes** - Theme management
- **react-resizable-panels** - Resizable panel layouts

## Vite Configuration

Create or update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

## TypeScript Configuration

Update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

## Troubleshooting

### Can't find module '@tailwindcss/vite'
Make sure you installed Tailwind v4 alpha:
```bash
npm install tailwindcss@next @tailwindcss/vite@next
```

### Icons not showing up
Ensure lucide-react is installed:
```bash
npm install lucide-react
```

### Sonner toasts not appearing
Check you imported the correct version:
```bash
npm install sonner@2.0.3
```

### Radix components causing errors
Install all required Radix packages - missing even one will cause import errors.

---

**Note:** All dependencies use `latest` versions except where specifically pinned (Tailwind v4, Sonner 2.0.3). This ensures you get the most up-to-date packages while maintaining compatibility with the codebase.
