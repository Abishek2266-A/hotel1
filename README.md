# Aura Grand Resort & Spa | Luxury Multi-Page Website & Express Backend

A state-of-the-art, premium full-stack hotel website built for **Aura Grand Resort & Spa** (Anaikatti, Kerala). It features a gorgeous responsive React (JSX) front-end, a robust dark-and-gold luxury design system, automated SEO tag management, a Node.js/Express persistent backend, and a Nodemailer email notification system addressed direct to concierge support.

---

## 🏰 Key Features

- **Luxury Design System**: Tailored HSL colors (champagne gold accents, rich charcoal, soft ivory), Playfair Display headings, glassmorphic inputs, scroll animations, custom premium scrollbars, and fluid responsive grids.
- **Dynamic SEO Management**: Adaptive `SEO.jsx` component that automatically updates `<title>` tags, meta descriptions, search keywords, canonical links, and OpenGraph tags dynamically on page navigation.
- **Persistent Local Database**: Zero-config file databases that persist bookings and exclusives newsletter subscribers in JSON formats (`backend/data/`).
- **Concierge Email Notifications**: Dispatches premium, gold-themed HTML email alerts of bookings straight to `abishekmurugesan1266@gmail.com` with robust fail-safe mock Ethereal fallbacks.
- **Dual-Mode Production Hosting**:
  - **Strategy A (All-in-One)**: The backend Express server automatically hosts your compiled static frontend folder (`dist/`) under a single port, complete with wildcard routings to prevent page refresh `404` errors.
  - **Strategy B (Decoupled)**: Supports separate client-server hosting (e.g. Vercel + Render) using a custom `VITE_API_URL` environment router.

---

## 📂 Project Directory Structure

```
├── backend/                  # Node.js/Express Backend
│   ├── data/                 # JSON persistent database arrays
│   │   ├── bookings.json     # Saved reservation records
│   │   └── subscribers.json  # Exclusives newsletter database
│   ├── .env.example          # Environment template
│   ├── .env                  # Live environment (Gmail SMTP keys)
│   ├── server.js             # Express core server routes & SMTP setup
│   └── package.json          # Express dependencies
│
├── src/                      # Vite + React Frontend
│   ├── components/           # Reusable React Layouts
│   │   ├── BookingBar.jsx    # Floating reservation selector widget
│   │   ├── Navbar.jsx        # Sticky glassmorphic header navigation
│   │   ├── Footer.jsx        # Direct-booking footer & newsletter
│   │   └── SEO.jsx           # Asynchronous search tags manager
│   ├── pages/                # Content Pages
│   │   ├── Home.jsx          # Hero space, story narratives & testimonials
│   │   ├── Rooms.jsx         # Live category filtering and suite cards
│   │   ├── Dining.jsx        # Cuisine summaries & interactive menus
│   │   ├── Amenities.jsx     # Spa, pool details, and activity timeline
│   │   └── Contact.jsx       # Enquiry forms, maps, FAQs & booking reference
│   ├── App.jsx               # Page router hub
│   ├── main.jsx              # React app bootstrap
│   └── index.css             # Unified luxury stylesheet
│
├── index.html                # App entry HTML template (fonts & base SEO)
├── vite.config.js            # Vite bundler configs & local API proxy rules
└── package.json              # Frontend scripts & dependencies
```

---

## 🛠️ Quick Start Guide

### 1. Install Dependencies
Run in your main project folder to download React dependencies:
```bash
npm install
```

Run in the backend folder to download Express and Nodemailer dependencies:
```bash
cd backend
npm install
cd ..
```

### 2. Launch Local Development (Proxy Active)
1. **Start the Backend Server** (Port `5001`):
   ```bash
   npm run start-backend
   ```
2. **Start the Frontend Dev Client** (Port `5173`):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173/` in your browser. All calls to `/api` route dynamically to port `5001`!

---

## 📧 Real Email Alerts Setup (Gmail SMTP)

Currently, the server runs in **mock sandbox mode**, outputting a clickable preview link in the terminal logs instead of emailing your account. To receive real email alerts directly inside `abishekmurugesan1266@gmail.com`:

1. Open your [backend/.env](file:///Users/abishek/hotel/backend/.env) file.
2. Generate a **Google App Password** inside your Google Account Security panel (under 2-Step Verification).
3. Update the parameters:
   ```env
   PORT=5001
   EMAIL_USER=abishekmurugesan1266@gmail.com
   EMAIL_PASS=abcd efgh ijkl mnop
   ```
4. Restart your backend, and booking inquiries will immediately land in your real Gmail inbox!

---

## 🚀 Compiling and Production Hosting

### Strategy A: VPS / Render Single-Port Hosting (Recommended)
1. Compile your frontend client into optimized static assets:
   ```bash
   npm run build
   ```
   *Generates the static `dist/` directory.*
2. Launch the backend server:
   ```bash
   npm run start-backend
   ```
   The Express server automatically detects the `/dist` bundle on bootup and serves both the React website and the APIs under port `5001`!

### Strategy B: Vercel / Netlify Decoupled Hosting
If you host React separately from the backend:
1. Specify your live Express backend URL inside your frontend hosting dashboard:
   `VITE_API_URL=https://your-backend-api.onrender.com`
2. Compile and deploy! The React client will automatically adapt all fetches to send requests directly to your remote server.
