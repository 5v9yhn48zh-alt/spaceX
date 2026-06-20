# 💼 Investor Chat Platform

A real-time messaging platform for investment discussions built with Next.js, Firebase, and Tailwind CSS.

## ✨ Features

✅ **Real-time Messaging** - Instant message delivery using Firebase Firestore  
✅ **User Authentication** - Secure login and signup with Firebase Auth  
✅ **Modern UI** - Beautiful dark theme with Tailwind CSS  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Vercel Deployment Ready** - One-click deployment  

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/5v9yhn48zh-alt/spaceX.git
cd spaceX
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Get your Firebase config credentials

### 4. Configure Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Firebase credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000`

## 🗄 Firestore Database Structure

### Collections

#### `users`
```
/users/{uid}
  - email: string
  - displayName: string
  - createdAt: timestamp
```

#### `messages`
```
/messages/{messageId}
  - text: string
  - sender: string (uid)
  - senderName: string
  - recipientId: string (uid)
  - timestamp: timestamp
  - participants: array (both uids)
```

## 🌐 Deployment to Vercel

### 1. Deploy to Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Add Environment Variables (your Firebase config)
5. Click "Deploy"

### 2. Enable Firebase Security Rules

Update your Firestore Security Rules in Firebase Console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    match /messages/{document=**} {
      allow read: if request.auth.uid in resource.data.participants;
      allow create: if request.auth.uid == request.resource.data.sender;
    }
  }
}
```

## 💻 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run linter
```

## 📁 File Structure

```
spaceX/
├── src/
│   ├── config/
│   │   └── firebase.ts          # Firebase configuration
│   ├── pages/
│   │   ├── _app.tsx             # App wrapper
│   │   ├── _document.tsx        # Document template
│   │   ├── index.tsx            # Home page
│   │   ├── login.tsx            # Login page
│   │   ├── signup.tsx           # Signup page
│   │   └── chat.tsx             # Chat page
│   └── styles/
│       └── globals.css          # Global styles
├── .env.local.example           # Environment variables template
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

## 🎯 Next Steps

- [ ] Add user search/discovery
- [ ] Implement chat groups/channels
- [ ] Add file sharing
- [ ] Add typing indicators
- [ ] Add message read receipts
- [ ] Add user presence
- [ ] Add notifications
- [ ] Add message search

## 📝 License

MIT

## 📞 Support

For support, reach out to support@investor-chat.com
