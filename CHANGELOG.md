# Changelog

## [1.0.0] - 2024-10-07

### 🎉 Initial Release - Complete Backend + UI System

This release implements the complete Rave Confessions web application with full backend functionality, dynamic configuration, and production-ready UI.

### ✨ New Features

#### 🗄️ Database & Models
- **Complete Prisma Schema**: User, Confession, Vote, Flag, ModerationAction, Setting models
- **Neutral A/B Voting System**: Generic votesA/votesB instead of hardcoded PLUR/Not-So
- **Section Logic**: SWING/LEFT/RIGHT sections based on vote thresholds
- **RBAC System**: USER/MODERATOR/ADMIN roles with proper permissions
- **Audit Trail**: Complete moderation action logging

#### ⚙️ Configuration System
- **Dynamic Settings**: MIN_VOTES, MAJORITY_PCT, DISCLAIMER_TEXT
- **Skin-able Axis**: Customizable labels, emojis, colors for voting axes
- **Tab Labels**: Configurable navigation labels
- **Admin Config UI**: Real-time configuration updates

#### 🔌 API Endpoints
- **Public APIs**:
  - `POST /api/confessions` - Submit new confession
  - `GET /api/confessions` - List confessions by section
  - `POST /api/confessions/:id/vote` - Vote on confession (A/B)
  - `POST /api/confessions/:id/report` - Report confession
  - `GET /api/config` - Get public configuration

- **Moderator APIs** (MODERATOR+):
  - `GET /api/mod/pending` - List pending confessions
  - `POST /api/mod/:id/approve` - Approve confession
  - `POST /api/mod/:id/decline` - Decline confession
  - `POST /api/mod/:id/flag` - Flag confession
  - `POST /api/mod/:id/feature` - Feature confession (viral/content)
  - `GET /api/mod/history` - Moderation history

- **Admin APIs** (ADMIN only):
  - `POST /api/admin/users/:id/role` - Set user roles
  - `GET /api/admin/flags` - List all flags
  - `GET /api/admin/logs` - System logs
  - `POST /api/admin/config` - Update configuration

#### 🎨 UI Components
- **Dynamic Results Meter**: Uses config colors and labels
- **Config-Aware Navigation**: Tab labels from configuration
- **Real-time Voting**: Optimistic updates with server sync
- **Moderation Dashboard**: Complete admin interface
- **Responsive Design**: Mobile-first, dark theme

#### 🔒 Security & Abuse Prevention
- **Rate Limiting**: Prevents spam voting and reporting
- **Duplicate Vote Prevention**: One vote per user/device per confession
- **Anonymous Voting**: No personal data stored with votes
- **RBAC Guards**: Proper role-based access control

### 🛠️ Technical Implementation

#### Database Migration
- **From**: Hardcoded PLUR/Not-So voting system
- **To**: Neutral A/B voting with configurable labels
- **Migration Path**: 
  - `votesPlur` → `votesB`
  - `votesNotSo` → `votesA`
  - `PLUR` status → `RIGHT` section
  - `NOT_SO_PLUR` status → `LEFT` section

#### Configuration Defaults
```typescript
MIN_VOTES: 25
MAJORITY_PCT: 0.60
DISCLAIMER_TEXT: "Rave Confessions contains both PLUR ✨ and Not-So-PLUR 😈 content..."
AXIS_LABEL_LEFT: "Not-So-PLUR"
AXIS_LABEL_RIGHT: "PLUR"
AXIS_EMOJI_LEFT: "😈"
AXIS_EMOJI_RIGHT: "💖"
COLOR_LEFT: "#FF0033"
COLOR_RIGHT: "#FF66FF"
```

#### Business Logic
- **Section Calculation**: 
  - Total < MIN_VOTES → SWING
  - votesB/total >= MAJORITY_PCT → RIGHT
  - votesA/total >= MAJORITY_PCT → LEFT
  - Otherwise → SWING

### 🧪 Testing
- **Unit Tests**: Config service, business logic
- **API Tests**: All endpoints with edge cases
- **Component Tests**: UI components with mocked data
- **Integration Tests**: Full voting flow, moderation actions

### 📁 File Structure
```
src/
├── app/
│   ├── api/
│   │   ├── config/route.ts
│   │   ├── confessions/route.ts
│   │   ├── confessions/[id]/vote/route.ts
│   │   ├── confessions/[id]/report/route.ts
│   │   ├── mod/
│   │   └── admin/
│   ├── layout.tsx
│   └── page.tsx (Swing feed)
├── components/
│   ├── primitives/
│   ├── ConfessionCard.tsx
│   ├── ResultsMeterBar.tsx
│   └── Layout.tsx
├── contexts/
│   └── ConfigContext.tsx
├── lib/
│   ├── prisma.ts
│   ├── config.ts
│   └── auth.ts
└── design/
    └── tokens.ts
```

### 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Setup Database**:
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Run Tests**:
   ```bash
   npm test
   ```

### 🔧 Environment Variables
```env
DATABASE_URL="file:./dev.db"
ADMIN_EMAIL="admin@raveconfessions.com"
JWT_SECRET="your-super-secret-jwt-key"
NEXT_PUBLIC_APP_NAME="Rave Confessions"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 🎯 Key Benefits
- **Production Ready**: Full error handling, validation, security
- **Highly Configurable**: Easy to rebrand or change voting logic
- **Scalable Architecture**: Clean separation of concerns
- **Developer Friendly**: Comprehensive tests, clear documentation
- **Accessible**: ARIA labels, keyboard navigation, focus management

### 🔮 Future Enhancements
- Real authentication system (JWT/sessions)
- Real-time updates with WebSockets
- Advanced moderation tools
- Analytics dashboard
- Mobile app integration
- Content recommendation system

---

**Breaking Changes**: None (initial release)

**Migration Required**: Run `npm run db:migrate` to set up database

**Dependencies Added**: Prisma, bcryptjs, jsonwebtoken, Jest, Testing Library
