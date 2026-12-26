import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: '@electrozone_user',
  ACCOUNTS: '@electrozone_accounts',
  CART: '@electrozone_cart',
  FAVORITES: '@electrozone_favorites',
  ORDERS: '@electrozone_orders',
};

export const ADMIN_ACCOUNT = {
  name: 'Kasun',
  fullName: 'Kasun Perera',
  email: 'admin@gmail.com',
  password: 'Admin@123',
  phone: '+94 77 456 7890',
  location: 'Vavuniya, SL',
};

const INITIAL_CART = [
  {
    productId: 'lg-fridge-340',
    color: 'Stainless',
    quantity: 1,
  },
  {
    productId: 'panasonic-fan',
    color: 'Silver White',
    quantity: 1,
  },
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(ADMIN_ACCOUNT);
  const [accounts, setAccounts] = useState([ADMIN_ACCOUNT]);
  const [cart, setCart] = useState(INITIAL_CART);
  const [favorites, setFavorites] = useState(['lg-fridge-340']);
  const [orders, setOrders] = useState([]);
  const [notificationsCount, setNotificationsCount] = useState(3);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [savedUser, savedAccounts, savedCart, savedFavs, savedOrders] =
          await Promise.all([
            AsyncStorage.getItem(STORAGE_KEYS.USER),
            AsyncStorage.getItem(STORAGE_KEYS.ACCOUNTS),
            AsyncStorage.getItem(STORAGE_KEYS.CART),
            AsyncStorage.getItem(STORAGE_KEYS.FAVORITES),
            AsyncStorage.getItem(STORAGE_KEYS.ORDERS),
          ]);
        if (!mounted) return;
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedAccounts) {
          const parsed = JSON.parse(savedAccounts);
          const hasAdmin = parsed.some(
            (acc) => acc.email.toLowerCase() === ADMIN_ACCOUNT.email
          );
          setAccounts(hasAdmin ? parsed : [ADMIN_ACCOUNT, ...parsed]);
        }
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedFavs) setFavorites(JSON.parse(savedFavs));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
      } catch (_err) {
        // Fallback to defaults if storage unavailable
      } finally {
        if (mounted) setHydrated(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage persistence errors gracefully
    }
  };

  const verifyCredentials = useCallback(
    (email, password) => {
      const normalized = email.trim().toLowerCase();
      const matched = accounts.find(
        (acc) => acc.email.toLowerCase() === normalized
      );

      if (!matched) {
        return {
          ok: false,
          error:
            'Account not found. Sign in with admin@gmail.com / Admin@123 or create an account.',
        };
      }

      if (matched.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password. Please check your password and try again.',
        };
      }

      return { ok: true, account: matched };
    },
    [accounts]
  );

  const emailExists = useCallback(
    (email) => {
      const normalized = email.trim().toLowerCase();
      return accounts.some((acc) => acc.email.toLowerCase() === normalized);
    },
    [accounts]
  );

  const loginUser = useCallback((account) => {
    const nextUser = {
      name: account.name || account.fullName?.split(' ')[0] || 'Kasun',
      fullName: account.fullName || 'Kasun Perera',
      email: account.email || ADMIN_ACCOUNT.email,
      phone: account.phone || ADMIN_ACCOUNT.phone,
      location: account.location || 'Vavuniya, SL',
    };
    setUser(nextUser);
    persist(STORAGE_KEYS.USER, nextUser);
  }, []);

  const registerUser = useCallback(({ fullName, email, phone, password }) => {
    const firstName =
      fullName && fullName.trim() ? fullName.trim().split(' ')[0] : 'Kasun';
    const newAccount = {
      name: firstName,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password,
      location: 'Vavuniya, SL',
    };

    setAccounts((prev) => {
      const filtered = prev.filter(
        (acc) => acc.email.toLowerCase() !== newAccount.email
      );
      const next = [...filtered, newAccount];
      persist(STORAGE_KEYS.ACCOUNTS, next);
      return next;
    });

    setUser(newAccount);
    persist(STORAGE_KEYS.USER, newAccount);
    return newAccount;
  }, []);

  const addToCart = (productId, color, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.color === color
      );
      let next;
      if (idx >= 0) {
        next = prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        next = [...prev, { productId, color, quantity }];
      }
      persist(STORAGE_KEYS.CART, next);
      return next;
    });
  };

  const updateCartQuantity = (productId, color, delta) => {
    setCart((prev) => {
      const next = prev
        .map((item) =>
          item.productId === productId && item.color === color
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      persist(STORAGE_KEYS.CART, next);
      return next;
    });
  };

  const removeFromCart = (productId, color) => {
    setCart((prev) => {
      const next = prev.filter(
        (item) => !(item.productId === productId && item.color === color)
      );
      persist(STORAGE_KEYS.CART, next);
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    persist(STORAGE_KEYS.CART, []);
  };

  const placeOrder = ({ items, subtotal, discount, total, paymentMethod }) => {
    const orderId = `EZ-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      createdAt: new Date().toLocaleString(),
      customerName: user.fullName || user.name,
      deliveryLocation: user.location || 'Vavuniya, SL',
      phone: user.phone || '+94 77 456 7890',
      paymentMethod,
      items: items.map((entry) => ({
        productId: entry.product.id,
        name: entry.product.shortName,
        color: entry.color,
        quantity: entry.quantity,
        unitPrice: entry.product.price,
      })),
      itemCount: items.reduce((sum, entry) => sum + entry.quantity, 0),
      subtotal,
      discount,
      total,
      status: 'Confirmed',
    };

    setOrders((prev) => {
      const next = [newOrder, ...prev];
      persist(STORAGE_KEYS.ORDERS, next);
      return next;
    });

    setCart([]);
    persist(STORAGE_KEYS.CART, []);
    return newOrder;
  };

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      persist(STORAGE_KEYS.FAVORITES, next);
      return next;
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        user,
        accounts,
        cart,
        cartCount,
        favorites,
        orders,
        notificationsCount,
        hydrated,
        verifyCredentials,
        emailExists,
        loginUser,
        registerUser,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        placeOrder,
        toggleFavorite,
        setNotificationsCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
