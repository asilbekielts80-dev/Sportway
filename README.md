# SPORTWAY — online store starter

This is a responsive React + Vite storefront. Google sign-in and order persistence use Firebase Authentication and Cloud Firestore. Product catalogue/cart/favourites work in the browser immediately; real Google sign-in and order submission become active after Firebase setup.

## 1. Install
- Install Node.js 20+
- In this folder run `npm install`
- Copy `.env.example` to `.env` and fill in Firebase web-app config
- Run `npm run dev`

## 2. Enable Google sign-in
1. Create a project at https://console.firebase.google.com/
2. Add a Web App and copy its config into `.env`
3. Authentication → Sign-in method → enable Google
4. Authentication → Settings → Authorized domains: add your deployed domain
5. Firestore Database → Create database
6. Publish the rules from `firestore.rules`

## 3. Admin
After first Google login, copy your Firebase Authentication UID into `VITE_ADMIN_UID` in `.env`. This starter shows the admin marker for that account. For production, build a separate server-side admin workflow and role checks; do not rely on a client-side flag for privileged actions.

## 4. Deploy
Build with `npm run build`, then deploy the `dist` folder to Firebase Hosting, Netlify, or Vercel. Set the same `VITE_FIREBASE_*` and `VITE_ADMIN_UID` environment variables in the hosting dashboard, and add the production domain to Firebase Authorized domains.

## Important before accepting real orders
- Replace demo products and sample photos with your own verified inventory/photos.
- Add customer phone/address collection and a clear delivery/return policy.
- Configure server-side order notifications and payment provider if online payment is required. This starter records orders in Firestore but does not charge cards.
- Keep Firebase security rules enabled; never publish private service-account keys in frontend code.
