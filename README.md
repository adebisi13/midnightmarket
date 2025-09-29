## MidnightMarket

Modern e-commerce web app built with React + Vite + TailwindCSS. Midnight-themed UI with product browsing, search/filtering, cart + checkout mock, user profiles, and real-time chat via Firebase Realtime Database.

### Tech Stack
- React 18, Vite 5
- TailwindCSS (custom midnight-blue theme)
- React Router
- Redux Toolkit
- Firebase Realtime Database (chat)
- Swiper (carousel), Headless UI + Heroicons

### Getting Started
1. Install Node.js 18+.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Copy `.env.example` to `.env` and fill Firebase keys (or leave blank to disable chat).
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build && npm run preview
   ```

### Environment Variables
Create `.env` at the project root:
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

If unset, the Chat page loads a local echo mock so the rest of the app works.

### Project Structure
```
midnightmarket/
  public/
    mock-data/
      products.json
  src/
    components/
      CartSidebar.jsx
      Navbar.jsx
      Footer.jsx
      ProductCard.jsx
      QuickViewModal.jsx
      RatingStars.jsx
    pages/
      Home.jsx
      Products.jsx
      ProductDetail.jsx
      Cart.jsx
      Profile.jsx
      Chat.jsx
    services/
      api.js
    store/
      index.js
      slices/
        cartSlice.js
        productsSlice.js
        uiSlice.js
        userSlice.js
    firebase.js
    App.jsx
    main.jsx
    index.css
  index.html
  tailwind.config.js
  postcss.config.js
  vite.config.js
```

### Notes
- Animations: Tailwind + small transitions; Swiper for featured carousel.
- Data: Loaded from `public/mock-data/products.json` for demo purposes.
- State: Redux Toolkit stores cart, products, user, and UI states.
- Chat: Uses Firebase RTDB paths `/chats/{productId}/{threadId}`.


