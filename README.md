
#  Syncare — Smart Health & Wellness Companion

**Syncare** is a next-generation health and wellness tracking app that helps users synchronize their physical and mental well-being.  
Built with **React Native (Expo)** for a smooth mobile experience, **Node.js** for backend processing, and **Appwrite** as the cloud backend,  
Syncare offers a complete ecosystem for tracking, analyzing, and improving everyday health.

---

## 🌟 Key Features

### 🧘 Wellness Tracking
- Log your **sleep**, **steps**, and **water intake**
- Track your **mood** and journal your emotions daily
- Analyze trends and view personalized health insights

### 🧠 Intelligent Insights
- Get summaries and recommendations based on your activity
- AI-ready backend for future smart suggestions

### 🎯 Achievements & Motivation
- Unlock **badges** for milestones (e.g., consistent sleep, hydration goals)

### ⏰ Smart Reminders
- Get local notifications to hydrate, rest, or meditate

### 💬 Community Feed
- Share wellness updates with others in a positive community space

### 👤 Profile Customization
- Upload a profile image stored securely via **Appwrite Storage**
- Manage light/dark mode preferences seamlessly

---

## 🧩 Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | React Native (Expo SDK 54), React Navigation, Expo Notifications |
| Backend | Node.js, Express.js, Appwrite SDK |
| Storage | Appwrite Cloud Storage |
| Database | Appwrite Databases |
| Authentication | Appwrite Account API |

---

## ⚙️ Setup Guide

### 📦 Prerequisites

- Node.js ≥ 18
- npm or yarn
- Expo CLI
- Appwrite Cloud account → [https://cloud.appwrite.io](https://cloud.appwrite.io)

---

## 🪄 Step-by-Step Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/tm33976/syncare.git
cd syncare
```

---

### 2️⃣ Setup Appwrite

#### In Appwrite Console

1. Create a **new project** → name it `Syncare`
2. Add **React Native platform**
3. Create a **Database** → name it `syncare_db`
4. Add these **Collections:**

| Collection | ID Example | Fields |
|-------------|-------------|--------|
| `logs` | `logs` | `userId (string)`, `sleep (integer)`, `steps (integer)`, `water (double)`, `mood (integer)`, `date (string)` |
| `moods` | `moods` | `userId (string)`, `mood (integer)`, `note (string)` |
| `achievements` | `achievements` | `userId (string)`, `title (string)`, `earnedAt (datetime)` |
| `feed` | `feed` | `userId (string)`, `content (string)`, `createdAt (datetime)` |
| `users` | `users` | `name (string)`, `avatar (string)`, `email (string)` |

5. Create a **Storage Bucket** → name it `avatars`
   - Enable **file upload** and **read permissions** for authenticated users.

6. Go to **API Keys → Create Key**
   - Scopes: `databases`, `storage`, `users`, `functions`
   - Copy your **Project ID**, **API Key**, and **Endpoint**.

---

### 3️⃣ Setup Backend

```bash
cd backend
npm install
cp .env.sample .env
```

Fill your `.env` with Appwrite details:

```env
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
APPWRITE_API_KEY=YOUR_API_KEY
DATABASE_ID=YOUR_DATABASE_ID
LOGS_COLLECTION_ID=logs
MOODS_COLLECTION_ID=moods
ACHIEVEMENTS_COLLECTION_ID=achievements
FEED_COLLECTION_ID=feed
USERS_COLLECTION_ID=users
PORT=5000
```

Start backend:
```bash
npm start
```
Backend runs at: **http://localhost:5000**

---

### 4️⃣ Setup Mobile App

```bash
cd mobile
npm install
cp .env.sample .env
```

Edit `.env`:

```env
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
EXPO_PUBLIC_APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
EXPO_PUBLIC_DATABASE_ID=YOUR_DATABASE_ID
EXPO_PUBLIC_LOGS_COLLECTION_ID=logs
EXPO_PUBLIC_STORAGE_BUCKET_ID=avatars
EXPO_PUBLIC_BACKEND_URL=http://localhost:5000
```

Run app:
```bash
npx expo start
```

Scan the QR using **Expo Go** to run Syncare on your device.

---

## 🧠 Folder Structure

```
syncare/
├── backend/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── .env
│   ├── .env.sample
│   ├── package.json
│   └── server.js
└── mobile/
    ├── appwrite.js
    ├── screens/
    ├── components/
    ├── .env
    ├── .env.sample
    └── App.js
```

---

## 🔐 Environment Variables Overview

### Mobile `.env.sample`
```bash
EXPO_PUBLIC_APPWRITE_ENDPOINT=
EXPO_PUBLIC_APPWRITE_PROJECT_ID=
EXPO_PUBLIC_DATABASE_ID=
EXPO_PUBLIC_LOGS_COLLECTION_ID=
EXPO_PUBLIC_STORAGE_BUCKET_ID=
EXPO_PUBLIC_BACKEND_URL=
```

### Backend `.env.sample`
```bash
APPWRITE_ENDPOINT=
APPWRITE_PROJECT_ID=
APPWRITE_API_KEY=
DATABASE_ID=
LOGS_COLLECTION_ID=
MOODS_COLLECTION_ID=
ACHIEVEMENTS_COLLECTION_ID=
FEED_COLLECTION_ID=
USERS_COLLECTION_ID=
```

---

## 🛡️ Permissions Setup (Appwrite)

### Database Permissions
For each collection:
- **Read:** Role → `user:$userId`
- **Write / Update / Delete:** Role → `user:$userId`

### Storage Permissions
For your `avatars` bucket:
- **Read:** `user:$userId`
- **Write:** `user:$userId`

This ensures each user can only manage their own data and profile images.

---

## 🚀 Deployment

You can deploy easily on:
- **Render / Railway / Fly.io** → for backend  
- **Expo EAS Build / Play Store / TestFlight** → for mobile

When deployed, update:
```env
EXPO_PUBLIC_BACKEND_URL=https://your-backend-host.onrender.com
```

---





## 📄 Author

👨‍💻 **Tushar Mishra**  
📧 tm3390782@gmail.com  
🌐 [Portfolio](https://tushar-mishra-cse-portfolio.vercel.app) | [GitHub](https://github.com/tm33976) | [LinkedIn](https://www.linkedin.com/in/tushar-mishra-5253ab311/)

---
