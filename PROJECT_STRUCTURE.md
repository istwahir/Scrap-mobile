# 🏗️ Kiambu Recycling Platform - Project Structure

## 📁 Directory Overview

```
myapp/
├── 🎯 app/                          # Frontend Application
│   ├── 📱 Navigation Groups
│   │   ├── (auth)/                  # Authentication flow
│   │   ├── (citizen)/               # Citizen tab navigation
│   │   ├── (collector)/             # Collector tab navigation
│   │   └── (screens)/               # Standalone screens
│   │
│   ├── 🖼️ Screen Implementations
│   │   └── _screens/
│   │       ├── auth/                # Auth screens
│   │       ├── citizen/             # Citizen screens
│   │       └── collector/           # Collector screens
│   │
│   ├── 🌐 API & Data
│   │   ├── api/                     # API client services
│   │   ├── store/                   # Redux state management
│   │   └── types/                   # TypeScript definitions
│   │
│   ├── 🧩 UI & Logic
│   │   ├── components/              # Reusable components
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── services/                # Frontend services
│   │   └── utils/                   # Helper functions
│   │
│   └── 📄 Root Files
│       ├── _layout.tsx              # Root layout
│       ├── index.tsx                # Entry point
│       └── modal.tsx                # Modal example
│
├── 🔌 backend/                      # Backend API Server
│   ├── src/
│   │   ├── controllers/             # Request handlers
│   │   ├── models/                  # MongoDB schemas
│   │   ├── routes/                  # API endpoints
│   │   ├── middleware/              # Auth & validation
│   │   ├── config/                  # Database config
│   │   ├── app.ts                   # Express setup
│   │   └── index.ts                 # Server entry
│   │
│   ├── package.json                 # Backend dependencies
│   ├── tsconfig.json                # TypeScript config
│   └── .env.example                 # Environment template
│
├── 📸 assets/                       # Static Assets
│   └── images/                      # App images & icons
│
├── 🔧 Configuration Files
│   ├── app.json                     # Expo configuration
│   ├── package.json                 # Frontend dependencies
│   ├── tsconfig.json                # TypeScript config
│   └── eslint.config.js             # ESLint rules
│
└── 📚 Documentation
    ├── README.md
    ├── EXPO_ROUTER_STRUCTURE.md
    ├── RESTRUCTURE_FINAL.md
    ├── RESTRUCTURE_SUCCESS.md
    └── PROJECT_STRUCTURE.md         # This file
```

## 🎯 Frontend Structure (app/)

### Navigation
- **`(auth)/`** - Login, Register, OTP, Role Selection
- **`(citizen)/`** - Home, Requests, Rewards, Profile, Track Collector
- **`(collector)/`** - Dashboard, Requests Map, Active Job, Earnings, Profile
- **`(screens)/`** - Create Request, Explore Dropoffs, etc.

### Core
- **`api/`** - API client configurations
- **`components/`** - Reusable UI components
- **`hooks/`** - Custom React hooks
- **`services/`** - Location, Socket, Storage, M-Pesa services
- **`store/`** - Redux slices and store configuration
- **`types/`** - TypeScript interfaces and types
- **`utils/`** - Constants, helpers, validators

## 🔌 Backend Structure (backend/)

### Core
- **`controllers/`** - Business logic handlers
- **`models/`** - Database schemas (User, Collector, Request)
- **`routes/`** - API endpoint definitions
- **`middleware/`** - Authentication, validation
- **`config/`** - Database connection

## 📝 Import Paths

All frontend imports use `@/app/` prefix:

```tsx
import { Button } from '@/app/components/common/Button';
import { useAuth } from '@/app/hooks/useAuth';
import { APP_COLORS } from '@/app/utils/constants';
import { authApi } from '@/app/api/auth.api';
```

## 🚀 Commands

### Frontend
```bash
npx expo start              # Start development server
npx expo start --clear      # Start with cache cleared
npx expo start --web        # Start web only
```

### Backend
```bash
cd backend
npm install                 # Install dependencies
npm run dev                 # Start development server
npm run build              # Build for production
npm start                  # Start production server
```

## 🏷️ Key Features

- ✅ Clean separation: Frontend (`app/`) and Backend (`backend/`)
- ✅ Expo Router file-based navigation
- ✅ TypeScript throughout
- ✅ Redux for state management
- ✅ Real-time updates via Socket.IO
- ✅ M-Pesa integration
- ✅ Google Maps integration
- ✅ Push notifications

## 📱 User Flows

### Citizen Flow
1. Login/Register → Role Selection
2. Home Dashboard → View stats and quick actions
3. Create Request → Select materials, add location
4. Track Collector → Real-time GPS tracking
5. View Rewards → Redeem points for cash/vouchers

### Collector Flow
1. Login/Register → Role Selection
2. Dashboard → View earnings and statistics
3. Requests Map → See nearby collection requests
4. Accept Job → Navigate to customer location
5. Complete Job → Verify collection, earn money

---

**Last Updated:** November 3, 2025
**Status:** ✅ Production Ready
