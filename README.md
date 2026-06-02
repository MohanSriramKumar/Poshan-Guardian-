# Poshan Guardian

**Poshan Guardian** is a mobile-ready digital platform for India's Anganwadi ecosystem. It helps **parents**, **Anganwadi workers (AWW)**, **supervisors**, and **CDPOs** manage child nutrition, health tracking, and centre operations from one app—with secure **phone OTP login** and data stored in the **cloud**.

---

## Project description (for GitHub / resume — 350 characters)

```
Poshan Guardian is a mobile app for Anganwadi centres. Parents, workers, supervisors, and CDPOs use role-based dashboards to register children, track nutrition, submit monthly reports, and review progress. It uses phone OTP login and Firebase cloud storage. Built with React, TypeScript, and Capacitor for Android.
```

---

## Features

### Authentication & roles
- **Mobile OTP login** via Firebase Phone Authentication
- **Role-based access**: Parent, AWW, Supervisor, CDPO
- Protected routes so each role only sees their own dashboard
- Animated splash screen and demo mode for testing

### AWW (Anganwadi Worker)
- **Children registry** — add and search children (saved to Firestore)
- Monthly task reports (text-based submission on free Firebase plan)
- Dashboards for attendance, nutrition, health, education, maternal care, and more

### Supervisor
- Review AWW monthly reports (accept / reject with score and notes)
- Children overview aggregated from registered records
- Centre monitoring, inspections, performance, and alerts (UI)

### Parent
- View linked child profile (matched by parent mobile number)
- Attendance, nutrition, and feedback pages

### CDPO
- District-level analytics, budget, training, and compliance views

### Optional AI / ML (separate service)
- FastAPI backend under `ml_backend/` for risk scoring, diet plans, voice dictation, and assistant features (run separately when needed)

---

## Tech stack

| Layer | Technologies |
|--------|----------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| State / data | React Query, React Router |
| Auth & database | Firebase Auth (Phone), Cloud Firestore |
| Mobile | Capacitor 8, Android (Gradle) |
| Charts | Recharts |
| Legacy / optional | Supabase client (some legacy paths) |

---

## Screenshots

> Add screenshots to a `docs/screenshots/` folder and link them here, for example:
>
> `![Login](docs/screenshots/login.png)`
> `![AWW Dashboard](docs/screenshots/aww-dashboard.png)`

---

## Prerequisites

- **Node.js** 18+ and npm
- **Firebase** project (Spark/free plan works; Phone Auth + Firestore required)
- For **Android APK**: Android Studio, JDK 17+, Android SDK

---

## Environment variables

Create a `.env` file in the project root (do **not** commit real secrets to public GitHub):

```env
# Firebase (required for login + Firestore)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Supabase (optional — legacy features)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
VITE_SUPABASE_PROJECT_ID=your_supabase_project_id
```

---

## Firebase setup

1. Create a project at [Firebase Console](https://console.firebase.google.com/) (Spark plan is fine).
2. **Authentication** → Sign-in method → enable **Phone**.
3. **Firestore Database** → Create database (start in test mode for development).
4. Register a **Web app** and copy config into `.env`.
5. **Firestore rules** (adjust for production):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /children/{childId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.awwUserId == request.auth.uid;
      allow update, delete: if request.auth != null;
    }
    match /monthlyReports/{reportId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.awwUserId == request.auth.uid;
      allow update: if request.auth != null;
    }
  }
}
```

> **Note:** Firebase Storage requires Blaze billing in some regions. This project uses **Firestore-only** monthly reports (no photo upload) on the free plan.

For development without SMS quota, add **test phone numbers** under Authentication → Phone → *Phone numbers for testing*.

---

## Run locally (web)

```bash
git clone https://github.com/YOUR_USERNAME/poshan-guardian.git
cd poshan-guardian
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

**Build for production:**

```bash
npm run build
npm run preview
```

---

## Run on Android

### Sync web build to Android

```bash
npm run build
npx cap sync android
```

### Open in Android Studio

```bash
npx cap open android
```

- Wait for Gradle sync.
- Connect a device or start an emulator.
- Click **Run** (▶) on the `app` module.

### Build debug APK (command line)

```powershell
cd android
.\gradlew.bat assembleDebug
```

APK output:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Copy `app-debug.apk` to your phone and install (enable “Install unknown apps” if prompted).

---

## Project structure

```text
poshan-guardian/
├── src/
│   ├── contexts/          # Auth (Firebase)
│   ├── integrations/
│   │   ├── firebase/      # Firebase client, children, monthly reports
│   │   └── supabase/      # Legacy Supabase client
│   ├── pages/             # Role-based pages (parent, aww, supervisor, cdpo)
│   └── components/        # UI and layout
├── android/               # Capacitor Android project
├── ml_backend/            # Optional FastAPI ML service
├── capacitor.config.ts
└── package.json
```

---

## Main user flows

1. **Splash** → choose role → **mobile login** (OTP).
2. **AWW** → Children → **Add Child** → data saved in Firestore `children`.
3. **AWW** → Monthly Tasks → submit report → Firestore `monthlyReports`.
4. **Supervisor** → Review Reports → accept/reject with score.
5. **Parent** → My Child (if mobile number matches a child record).

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production web build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest tests |
| `npx cap sync android` | Copy web assets to Android project |

---

## Optional: ML backend

```bash
cd ml_backend
python -m venv venv
# Windows:
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

---

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit changes and open a Pull Request.

---

## License

This project is for educational and demonstration purposes. Add your preferred license (e.g. MIT) in a `LICENSE` file if you publish publicly.

---

## Author

**Your Name** — [GitHub](https://github.com/YOUR_USERNAME) · [LinkedIn](https://linkedin.com/in/YOUR_PROFILE)

---

## Acknowledgements

Built to support digital transformation in Anganwadi child nutrition and health monitoring (Poshan Abhiyaan context).
