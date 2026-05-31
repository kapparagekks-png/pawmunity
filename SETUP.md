# Pawmunity — Production Setup Guide

This guide walks you through connecting all third-party services so the app goes fully live.

---

## 1. Firebase (Auth + Database)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a new project.
2. Click **Add app → Web** and register your app.
3. Copy the config object and paste the values into `index.html` and `admin.html`:

```js
const FIREBASE_CONFIG = {
    apiKey:            "YOUR_FIREBASE_API_KEY",
    authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
    projectId:         "YOUR_PROJECT_ID",
    storageBucket:     "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId:             "YOUR_FIREBASE_APP_ID"
};
```

4. In Firebase Console → **Authentication → Sign-in method**: enable **Email/Password**.
5. In **Firestore Database**: create a database in **production mode**.
6. Set Firestore security rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      allow read: if request.auth != null;
    }
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    match /orders/{orderId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    match /bookings/{bookingId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    match /shop/{doc} { allow read: if request.auth != null; }
    match /products/{doc} { allow read: if request.auth != null; }
  }
}
```

---

## 2. Stripe

### Frontend key
1. Go to [dashboard.stripe.com](https://dashboard.stripe.com) → **Developers → API keys**.
2. Copy your **Publishable key** (starts with `pk_live_` or `pk_test_`).
3. In `index.html` replace:
```js
const STRIPE_PUBLIC_KEY = "YOUR_STRIPE_PUBLIC_KEY";
```

### Serverless function (backend)
4. In the Netlify dashboard → **Site settings → Environment variables**, add:
   - `STRIPE_SECRET_KEY` = your secret key (`sk_live_...` or `sk_test_...`)

5. Deploy with Netlify — the function at `netlify/functions/create-payment-intent.js` will auto-deploy.

> ⚠️ **Never** put your Stripe secret key in the frontend HTML.

---

## 3. Cloudinary (Image Uploads)

1. Create a free account at [cloudinary.com](https://cloudinary.com).
2. In your dashboard, find your **Cloud Name**.
3. Go to **Settings → Upload → Upload presets** and create an **unsigned** upload preset.
4. In `index.html` replace:
```js
const CLOUDINARY_CLOUD  = "YOUR_CLOUDINARY_CLOUD_NAME";
const CLOUDINARY_PRESET = "YOUR_CLOUDINARY_UPLOAD_PRESET";
```

---

## 4. EmailJS (Transactional Emails)

1. Create an account at [emailjs.com](https://www.emailjs.com).
2. Add an **Email Service** (Gmail, Outlook, etc.) and note the **Service ID**.
3. Create two email **Templates**:
   - **Booking confirmation** — use variables: `{{to_name}}`, `{{to_email}}`, `{{vet_name}}`, `{{slot}}`, `{{fee}}`, `{{clinic}}`
   - **Welcome email** — use variables: `{{to_name}}`, `{{to_email}}`, `{{username}}`
4. Copy your **Public Key** from Account settings.
5. In `index.html` replace:
```js
const EMAILJS_SERVICE_ID  = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";
const EMAILJS_WELCOME_TID = "YOUR_EMAILJS_WELCOME_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_EMAILJS_PUBLIC_KEY";
```

---

## 5. Admin Panel Setup

1. In Firebase Auth, create an admin user (Email/Password).
2. In `admin.html`, add the admin email to the allowlist:
```js
const ADMIN_EMAILS = ['admin@pawmunity.com', 'your-admin@email.com'];
```
3. Open `/admin.html` on your deployed site to log in.

---

## 6. Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Install Stripe dependency for functions
cd netlify/functions && npm install && cd ../..

# Login and deploy
netlify login
netlify init
netlify deploy --prod
```

Or simply drag and drop the project folder at [app.netlify.com](https://app.netlify.com).

---

## File Structure

```
pawmunity/
├── index.html                          # Main app
├── admin.html                          # Admin panel
├── netlify.toml                       # Netlify config
├── SETUP.md                           # This file
└── netlify/
    └── functions/
        ├── create-payment-intent.js    # Stripe serverless function
        └── package.json
```

---

## Quick-Start Checklist

- [ ] Firebase project created and config added to `index.html` + `admin.html`
- [ ] Firestore rules deployed
- [ ] Firebase Auth Email/Password enabled
- [ ] Stripe publishable key added to `index.html`
- [ ] `STRIPE_SECRET_KEY` env var set in Netlify
- [ ] Cloudinary cloud name + unsigned preset added to `index.html`
- [ ] EmailJS service, templates, and public key added to `index.html`
- [ ] Admin email added to `admin.html` allowlist
- [ ] Deployed to Netlify
