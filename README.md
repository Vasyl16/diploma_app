# 🛍️ Online Shopping Mobile Application

A full-stack e-commerce mobile application built with React Native (Expo) and NestJS.

## ✨ Features

- 🔐 User authentication with email verification
- 👤 Profile management
- 🛒 Product catalog browsing
- 📦 Order management with filtering
- 💳 Payment integration
- ❓ FAQ and Terms & Conditions

## 🛠️ Tech Stack

**Backend:** NestJS, PostgreSQL, Prisma ORM, JWT Authentication

**Mobile:** React Native (Expo), TypeScript, React Navigation

## 📁 Project Structure

```
project-root/
├── packages/
│   ├── backend/          # NestJS backend
│   └── mobile/           # React Native app
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd project-root
```

2. **Install backend dependencies**

```bash
cd packages/backend
npm install
```

3. **Install mobile dependencies**

```bash
cd ../mobile
npm install
```

### Environment Setup

**Backend** - Create `packages/backend/.env`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/shopping_db"
JWT_SECRET="your-secret-key"
PORT=3000
```

**Mobile** - Create `packages/mobile/.env`:

```env
EXPO_PUBLIC_API_URL="http://localhost:3000/api"
```

### Database Setup

```bash
cd packages/backend
npx prisma generate
npx prisma migrate dev
```

### Running the Application

**Backend:**

```bash
cd packages/backend
npm run start:dev
```

**Mobile:**

```bash
cd packages/mobile
npm start
# Then press 'a' for Android or 'i' for iOS
```

## 📝 Available Scripts

### Backend (`packages/backend`)

- `npm run start:dev` - Start development server
- `npm run build` - Build for production
- `npm run start:prod` - Run production build

### Mobile (`packages/mobile`)

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web browser

## 🔗 API Base URL

Development: `http://localhost:3000/api`

## 📄 License

This project is licensed under the MIT License.
