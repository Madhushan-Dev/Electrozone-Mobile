# ⚡ ElectroZone — Smart Electrical Store Mobile App

> **In-Course Assessment 03 — TICT4242(P) Mobile Application Development (Practical)**  
> Department of Information and Communication Technology, Faculty of Technological Studies, **University of Vavuniya, Sri Lanka**

ElectroZone is a modern dark-themed smart electrical appliance e-commerce mobile application built with **React Native**, **Expo**, **React Navigation**, **AsyncStorage**, and **`@expo/vector-icons`**.

---

## ✨ Features

- **Authentication with Custom Verification Hooks (`hooks/useAuthVerification.js`)**
  - **Login Screen**: Real-time field validation (`useState`, `useEffect`, `useMemo`, `useCallback`), credential verification against the demo admin account (`admin@gmail.com` / `Admin@123`) or any newly registered account, Face ID quick login, and Guest login.
  - **Register Screen**: Full Name, Email format & duplicate check, Phone Number validation, strong Password rules (`8+ chars`, uppercase, lowercase, number, special character) with a live 5-segment strength meter, Confirm Password matching, Terms agreement, and `AsyncStorage` account persistence.
- **Smart Store Dashboard (`screens/HomeScreen.js`)**
  - Personalized greeting header with location (`Vavuniya, SL`), live notification counter, and live shopping cart badge.
  - Real-time `Smart search` filtering, interactive **Smart Home Sale (Up to 35% OFF)** promo carousel, category filter pills (`Fans`, `Fridges`, `Washers`, `TVs`, `Kitchen`), and **Trending Smart Appliances** showcase.
- **Product Detail Showcase (`screens/ProductDetailScreen.js`)**
  - Multi-angle product gallery with interactive **`360° View`** toggle, `IN STOCK` & `5-STAR RATING` indicators, 2×2 **Smart Specs** grid (`Capacity`, `Energy`, `Warranty`, `Smart ThinQ`), selectable color finishes, favorite/share actions, quantity stepper, **Add to Cart**, and one-tap **Buy Now**.
- **Categories Catalog (`screens/CategoriesScreen.js`)**
  - Filterable and sortable (`Popular`, `Price: Low`, `Top Rated`) 2-column grid with favorites and quick add-to-cart.
- **Shopping Cart & Order Confirmation (`screens/CartScreen.js`)**
  - Persistent cart stored in `AsyncStorage`, quantity controls, promo code support (`SMART35` for 15% off), in-app **Checkout & Payment Selection** (`Cash on Delivery`, `Visa / Mastercard`, `Online Bank Transfer`), **Order Confirmed!** receipt modal, and persisted **Confirmed Orders** history.
- **About ElectroZone (`screens/AboutScreen.js`)**
  - University of Vavuniya project overview, mission highlights, support contact (`+94 24 122 4687`), expandable University Project Details, and sign-out action.

---

## 🔐 Demo Credentials

| Field | Value |
|---|---|
| **Email** | `admin@gmail.com` |
| **Password** | `Admin@123` |

*(You can also register a new account via the **Sign Up** screen—it is verified and persisted locally in `AsyncStorage`.)*

---

## 🛠️ Tech Stack

- **Framework**: React Native + Expo (`expo`, `expo-linear-gradient`, `expo-status-bar`)
- **Navigation**: React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`)
- **Icons**: `@expo/vector-icons` (`Ionicons`, `MaterialIcons`, `Feather`, `FontAwesome5`)
- **Persistence**: `@react-native-async-storage/async-storage`
- **Safe Area**: `react-native-safe-area-context`

---

## 📂 Project Structure

```text
.
├── App.js                        # Root Navigator (Native Stack + Bottom Tabs)
├── index.js                      # Expo entry point
├── app.json                      # Expo app configuration
├── assets/
│   └── products/                 # Local appliance showcase & avatar images
├── components/
│   ├── ElectroZoneLogo.js        # Glowing brand emblem component
│   ├── FormInput.js              # Reusable validated form input component
│   └── ProductCard.js            # Reusable horizontal & grid appliance card
├── constants/
│   └── theme.js                  # Centralized dark navy/cyan design tokens
├── context/
│   └── AppContext.js             # Global auth, cart, favorites & orders state
├── data/
│   └── products.js               # Smart appliance catalog, categories & promos
├── hooks/
│   └── useAuthVerification.js    # Custom Login & Register verification hooks
└── screens/
    ├── LoginScreen.js
    ├── RegisterScreen.js
    ├── HomeScreen.js
    ├── CategoriesScreen.js
    ├── ProductDetailScreen.js
    ├── CartScreen.js
    └── AboutScreen.js
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Expo Go](https://expo.dev/go) on Android/iOS, an Android Emulator, or a modern web browser

### Installation & Running

```bash
# 1. Clone the repository
git clone https://github.com/Madhushan-Dev/Electrozone-Mobile.git
cd Electrozone-Mobile

# 2. Install dependencies
npm install

# 3. Start the Expo development server
npx expo start
```

Press **`a`** for Android Emulator, **`w`** for Web, or scan the QR code with **Expo Go** on your physical device.

---

## 📚 React Native Concepts Demonstrated (ICA-03 Rubric)

1. **State Management** — `useState`, `useEffect`, `useMemo`, `useCallback`, and Context API (`AppContext`).
2. **Component Reusability & Modularity** — `ElectroZoneLogo`, `FormInput`, and `ProductCard`.
3. **Navigation** — Native Stack Navigator nested with Bottom Tab Navigator via React Navigation.
4. **Form Handling & Validation** — Custom verification hooks for Login & Registration with live feedback.
5. **Conditional Rendering** — Validation states, password strength meter, empty cart vs checkout/receipt modals, badges, and accordions.
6. **Styling** — `StyleSheet.create(...)` with centralized dark theme tokens (`constants/theme.js`).
7. **Local Data Handling** — Static product/category arrays + `AsyncStorage` persistence for accounts, cart, favorites, and orders.
8. **Error Handling** — Graceful `try/catch` guards and user-friendly inline feedback.

---

## 📄 License

This project is licensed under the terms of the [LICENSE](./LICENSE) file.
