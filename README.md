# MkulimaTech — Agriculture Marketplace

A production-ready agriculture marketplace connecting farmers directly with buyers. Built with vanilla HTML, CSS, and JavaScript, backed by Firebase (Authentication, Firestore, Storage). PWA-ready and deployable to any static host.

## Features

- Responsive landing page, marketplace, product detail, dashboards, and profile pages
- Email/password + Google authentication
- Farmer and Buyer dashboards with role-based views
- Product upload with multi-image support (Firebase Storage)
- Search, filters, and categories
- Favorites, reviews & ratings, notifications
- AI Farming Assistant (local knowledge base out of the box; pluggable to a real AI backend)
- Market prices table and weather widget
- One-tap WhatsApp contact
- PWA installable, offline app-shell caching via service worker

## Folder Structure

```
agrilink/
├── index.html          Landing page
├── login.html           Login
├── register.html        Registration
├── marketplace.html     Product listing + search/filters
├── product.html          Product detail, reviews, related items
├── dashboard.html       Farmer/Buyer dashboard (tabs: overview, products, upload, favorites, notifications, AI, prices, weather)
├── profile.html          User profile (own + public view)
├── manifest.json         PWA manifest
├── service-worker.js    PWA offline caching
├── firestore.rules       Firestore security rules
├── css/
│   ├── style.css         Core design system (variables, navbar, footer, buttons, forms)
│   ├── landing.css       Landing page sections
│   ├── auth.css          Login/register layout
│   ├── dashboard.css     Dashboard layout, stats, tables
│   └── marketplace.css   Marketplace grid, product detail, profile
├── js/
│   ├── firebase-config.js  Firebase init — ADD YOUR CREDENTIALS HERE
│   ├── utils.js             Shared helpers (toasts, formatters, categories)
│   ├── auth.js               Auth logic (register/login/logout/guards)
│   ├── products.js           Product/favorites/reviews/notifications CRUD
│   ├── components.js         Reusable renderers (product cards, notif items)
│   ├── market-prices.js      Market price table loader
│   ├── weather.js            Weather widget (sample data / OpenWeatherMap)
│   ├── ai-assistant.js       AI chat (local KB / pluggable backend)
│   ├── dashboard.js          Dashboard controller
│   ├── product-detail.js     Product page controller
│   ├── profile.js            Profile page controller
│   └── app.js                 Global nav/auth-state/PWA install logic
├── images/                Hero image, placeholder product image
├── icons/                  PWA icons
└── assets/                 Reserved for additional static assets
```

## Setup

### 1. Create a Firebase project
1. Go to https://console.firebase.google.com/ and create a project.
2. **Authentication** → Sign-in method → enable **Email/Password** and **Google**.
3. **Firestore Database** → Create database (start in production mode).
4. **Storage** → Get started (default rules, then deploy `firestore.rules` equivalent for Storage if desired).
5. Project Settings → General → Your apps → Add a **Web app** → copy the config object.

### 2. Add your Firebase credentials
Open `js/firebase-config.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Deploy Firestore security rules
Install the Firebase CLI, then:
```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # point it at this folder, use the existing firestore.rules
firebase deploy --only firestore:rules
```

### 4. (Optional) Seed market prices
The `marketPrices` collection powers the live prices table. Add documents shaped like:
```json
{ "crop": "Maize", "market": "Nairobi (Wakulima)", "price": 4800, "unit": "90kg bag", "trend": "up", "updatedAt": <timestamp> }
```
Until seeded, the UI shows realistic sample data automatically.

### 5. (Optional) Enable live weather
Get a free API key from https://openweathermap.org/api and paste it into `OPENWEATHER_API_KEY` in `js/weather.js`. Sample data is shown until then.

### 6. (Optional) Enable a real AI backend
Calling Anthropic's API directly from the browser would expose your key. Deploy a small serverless function (Firebase Cloud Functions, Vercel, etc.) that holds your API key and proxies chat requests, then set `AI_ENDPOINT` in `js/ai-assistant.js` to that function's URL. Until then, a local rule-based farming knowledge base answers common questions.

## Local Development

Any static file server works, e.g.:
```bash
npx serve .
# or
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Deployment

**Firebase Hosting** (recommended, pairs naturally with the rest of the stack):
```bash
firebase init hosting   # set public directory to "." (this folder)
firebase deploy
```

**Netlify / Vercel**: drag-and-drop this folder, or connect the GitHub repo — no build step required, it's static HTML/CSS/JS.

**GitHub Pages**: push this folder to a repo and enable Pages on the `main` branch root.

## Notes

- Firestore composite indexes: if a query fails with an index error in the console, Firebase will give you a direct link to auto-create the needed index (e.g. for notifications filtered by `userId` + `read`).
- Replace `images/hero-farm.jpg` and `images/placeholder-product.jpg` with real photography before going to production.
- Replace the generated PWA icons in `icons/` with your real brand icons (192x192, 512x512, plus maskable variants).
