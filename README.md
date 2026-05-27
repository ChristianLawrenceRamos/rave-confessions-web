# 🎭 Rave Confessions - Complete Web Application

A full-stack web application for anonymous rave confession sharing with dynamic voting, moderation, and configuration systems.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Setup

1. **Clone and Install**:
   ```bash
   cd rave-confessions-web
   npm install
   ```

2. **Setup Database**:
   ```bash
   npm run db:migrate    # Create database schema
   npm run db:seed       # Seed with sample data
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Access the App**:
   - **Main App**: http://localhost:3000
   - **Database Studio**: `npm run db:studio`

## 🎯 Features

### 🗳️ Dynamic Voting System
- **A/B Voting**: Neutral voting system with configurable labels
- **Real-time Results**: Live vote counting with optimistic updates
- **Section Logic**: Automatic categorization (Swing/PLUR/Not-So-PLUR)
- **Threshold-based**: Configurable minimum votes and majority percentage

### ⚙️ Configuration System
- **Skin-able Interface**: Customize colors, labels, emojis
- **Dynamic Settings**: MIN_VOTES, MAJORITY_PCT, disclaimer text
- **Admin Control**: Real-time configuration updates
- **Brand Flexibility**: Easy to rebrand for different communities

### 👥 Role-Based Access Control
- **USER**: Vote and submit confessions
- **MODERATOR**: Approve/decline/feature confessions
- **ADMIN**: User management, system configuration, flags

### 🛡️ Security & Moderation
- **Rate Limiting**: Prevents spam and abuse
- **Duplicate Prevention**: One vote per user/device
- **Content Flags**: User and moderator reporting
- **Audit Trail**: Complete moderation history

## 📁 Project Structure

```
rave-confessions-web/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── config/        # Configuration endpoints
│   │   │   ├── confessions/   # Confession CRUD & voting
│   │   │   ├── mod/           # Moderator endpoints
│   │   │   └── admin/         # Admin endpoints
│   │   ├── layout.tsx         # Root layout with config provider
│   │   └── page.tsx           # Home page (Swing feed)
│   ├── components/            # React components
│   │   ├── primitives/        # Reusable UI primitives
│   │   ├── ConfessionCard.tsx # Core confession display
│   │   ├── ResultsMeterBar.tsx # Voting visualization
│   │   └── Layout.tsx         # Navigation & layout
│   ├── contexts/              # React contexts
│   │   └── ConfigContext.tsx  # Dynamic configuration
│   ├── lib/                   # Utilities & services
│   │   ├── prisma.ts          # Database client
│   │   ├── config.ts          # Configuration service
│   │   └── auth.ts            # Authentication helpers
│   └── design/                # Design system
│       └── tokens.ts          # Design tokens
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts               # Database seeding
│   └── migrations/           # Database migrations
└── tests/                    # Test files
```

## 🔌 API Reference

### Public Endpoints

#### Submit Confession
```http
POST /api/confessions
Content-Type: application/json

{
  "text": "Your confession here..."
}
```

#### Vote on Confession
```http
POST /api/confessions/:id/vote
Content-Type: application/json

{
  "choice": "A" | "B",
  "deviceHash": "optional-device-id"
}
```

#### Get Confessions
```http
GET /api/confessions?section=SWING|LEFT|RIGHT&limit=20&cursor=last-id
```

#### Report Confession
```http
POST /api/confessions/:id/report
Content-Type: application/json

{
  "reason": "Optional reason"
}
```

### Moderator Endpoints (Requires MODERATOR+ role)

#### Get Pending Confessions
```http
GET /api/mod/pending
```

#### Approve Confession
```http
POST /api/mod/:id/approve
```

#### Feature Confession
```http
POST /api/mod/:id/feature
Content-Type: application/json

{
  "type": "viral" | "content"
}
```

### Admin Endpoints (Requires ADMIN role)

#### Update Configuration
```http
POST /api/admin/config
Content-Type: application/json

{
  "MIN_VOTES": 30,
  "MAJORITY_PCT": 0.65,
  "AXIS_LABEL_LEFT": "Evil",
  "COLOR_LEFT": "#FF0000"
}
```

#### Manage User Roles
```http
POST /api/admin/users/:id/role
Content-Type: application/json

{
  "role": "USER" | "MODERATOR" | "ADMIN"
}
```

## 🗄️ Database Schema

### Core Models

```prisma
model Confession {
  id              String   @id @default(cuid())
  text            String
  status          ConfessionStatus @default(PENDING)
  section         Section  @default(SWING)
  votesA          Int      @default(0)  // Not-So votes
  votesB          Int      @default(0)  // PLUR votes
  totalVotes      Int      @default(0)
  featuredViral   Boolean  @default(false)
  featuredContent Boolean  @default(false)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Vote {
  id            String      @id @default(cuid())
  confessionId  String
  choice        VoteChoice  // A or B
  deviceHash    String?     // Anonymous device tracking
  createdAt     DateTime    @default(now())
}

model Setting {
  key   String @id
  value String
}
```

## 🎨 Customization

### Configuration Options

All settings can be modified through the admin interface or directly in the database:

```typescript
interface AppConfig {
  MIN_VOTES: number           // Minimum votes to leave SWING
  MAJORITY_PCT: number        // Percentage needed for section change
  DISCLAIMER_TEXT: string     // Legal disclaimer text
  AXIS_LABEL_LEFT: string     // Left side label (e.g., "Not-So-PLUR")
  AXIS_LABEL_RIGHT: string    // Right side label (e.g., "PLUR")
  AXIS_EMOJI_LEFT: string     // Left side emoji (e.g., "😈")
  AXIS_EMOJI_RIGHT: string    // Right side emoji (e.g., "💖")
  COLOR_LEFT: string          // Left side color (e.g., "#FF0033")
  COLOR_RIGHT: string         // Right side color (e.g., "#FF66FF")
  TAB_LABELS: {               // Navigation labels
    swing: string
    left: string
    right: string
  }
}
```

### Default Configuration
- **MIN_VOTES**: 25 (minimum votes to leave SWING section)
- **MAJORITY_PCT**: 0.60 (60% threshold for section assignment)
- **Colors**: Red (#FF0033) for Not-So, Pink (#FF66FF) for PLUR
- **Labels**: "Not-So-PLUR" vs "PLUR" with 😈 and 💖 emojis

## 🧪 Testing

### Run Tests
```bash
npm test                 # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

### Test Coverage
- ✅ Configuration service logic
- ✅ Vote calculation algorithms
- ✅ API endpoint validation
- ✅ Component rendering and interactions
- ✅ Authentication and authorization

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/raveconfessions"

# Admin User (created on first run)
ADMIN_EMAIL="admin@yourdomain.com"

# Security
JWT_SECRET="your-production-secret-key"

# App Configuration
NEXT_PUBLIC_APP_NAME="Your App Name"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

### Database Migration (Production)
```bash
npx prisma migrate deploy
npx prisma db seed
```

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start dev server with hot reload
npm run build           # Production build
npm run start           # Start production server

# Database
npm run db:migrate      # Run database migrations
npm run db:seed         # Seed database with sample data
npm run db:reset        # Reset database (destructive!)
npm run db:generate     # Generate Prisma client
npm run db:studio       # Open Prisma Studio

# Testing & Quality
npm test                # Run tests
npm run lint            # ESLint check
```

## 🎯 Business Logic

### Section Assignment Algorithm
```typescript
function recalcSection(votesA: number, votesB: number, minVotes: number, majorityPct: number) {
  const total = votesA + votesB
  
  if (total < minVotes) return 'SWING'
  
  const votesBPct = votesB / total
  const votesAPct = votesA / total
  
  if (votesBPct >= majorityPct) return 'RIGHT'  // PLUR
  if (votesAPct >= majorityPct) return 'LEFT'   // Not-So
  return 'SWING'
}
```

### Voting Rules
- One vote per confession per user/device
- Votes are anonymous (no personal data stored)
- Live confessions only (PENDING/REMOVED cannot be voted on)
- Real-time section recalculation after each vote

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Database powered by [Prisma](https://prisma.io/)
- UI styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)

---

**🎉 Ready to confess? Start the server and let the PLUR vibes flow!**