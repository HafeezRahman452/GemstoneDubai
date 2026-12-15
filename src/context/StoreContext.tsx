import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  GEMSTONES,
  JEWELRY_COLLECTIONS,
  METAL_META,
  RING_SETTINGS,
  type GemstoneItem,
  type JewelryPiece,
  type MetalKey,
  type RingSetting,
} from '../data/catalog';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'AED' | 'PKR';

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  AED: { symbol: 'AED ', rate: 3.67 },
  PKR: { symbol: 'PKR ', rate: 278 },
};

export interface CartItem {
  cartKey: string;
  itemType: 'gemstone' | 'jewelry' | 'custom-ring';
  title: string;
  subtitle: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  swatchColor?: string;
  meta: {
    gemstoneId?: string;
    settingId?: string;
    jewelryId?: string;
    metal?: MetalKey;
    ringSize?: string;
    engraving?: string;
  };
}

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  phone?: string;
  shippingAddress?: string;
  ringSize?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface WishlistDoc {
  id: string;
  userId: string;
  itemType: 'gemstone' | 'jewelry';
  itemId: string;
  title: string;
  subtitle: string;
  price: number;
  imageUrl: string;
  createdAt?: Timestamp;
}

export interface SavedDesignDoc {
  id: string;
  userId: string;
  name: string;
  gemstoneId: string;
  gemstoneTitle: string;
  gemstonePrice: number;
  settingId: string;
  settingTitle: string;
  settingPrice: number;
  metal: MetalKey;
  ringSize: string;
  engraving: string;
  totalPrice: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type OrderStatus =
  | 'confirmed'
  | 'crafting'
  | 'certified'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface OrderItemSummary {
  title: string;
  subtitle: string;
  quantity: number;
  unitPrice: number;
  itemType: 'gemstone' | 'jewelry' | 'custom-ring';
}

export interface OrderDoc {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: 'card' | 'wire' | 'cod';
  status: OrderStatus;
  items: OrderItemSummary[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  notes: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type ConsultationStatus = 'requested' | 'scheduled' | 'completed' | 'cancelled';

export interface ConsultationDoc {
  id: string;
  userId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  jewelryType:
    | 'Engagement Ring'
    | 'Cocktail Ring'
    | 'Pendant Necklace'
    | 'Earrings'
    | 'Bracelet'
    | 'Loose Stone Sourcing';
  gemstonePreference: string;
  budgetRange:
    | '$2,500 - $5,000'
    | '$5,000 - $15,000'
    | '$15,000 - $35,000'
    | '$35,000+';
  preferredDate: string;
  notes: string;
  status: ConsultationStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

interface StoreContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  profile: UserProfileDoc | null;
  wishlist: WishlistDoc[];
  savedDesigns: SavedDesignDoc[];
  orders: OrderDoc[];
  consultations: ConsultationDoc[];
  adminOrders: OrderDoc[];
  adminConsultations: ConsultationDoc[];
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  toast: string | null;
  showToast: (msg: string) => void;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  updateProfileDetails: (updates: {
    displayName: string;
    phone: string;
    shippingAddress: string;
    ringSize: string;
  }) => Promise<void>;
  isWishlisted: (itemId: string) => boolean;
  toggleWishlistGemstone: (gem: GemstoneItem) => Promise<void>;
  toggleWishlistJewelry: (piece: JewelryPiece) => Promise<void>;
  saveRingDesign: (input: {
    name: string;
    gemstone: GemstoneItem;
    setting: RingSetting;
    metal: MetalKey;
    ringSize: string;
    engraving: string;
  }) => Promise<SavedDesignDoc | null>;
  deleteSavedDesign: (designId: string) => Promise<void>;
  addToCart: (item: CartItem) => void;
  updateCartQuantity: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  placeOrder: (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'card' | 'wire' | 'cod';
    notes: string;
  }) => Promise<OrderDoc | null>;
  bookConsultation: (input: {
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    jewelryType: ConsultationDoc['jewelryType'];
    gemstonePreference: string;
    budgetRange: ConsultationDoc['budgetRange'];
    preferredDate: string;
    notes: string;
  }) => Promise<ConsultationDoc | null>;
  cancelConsultation: (consultationId: string) => Promise<void>;
  updateOrderStatusAsAdmin: (orderId: string, status: OrderStatus) => Promise<void>;
  updateConsultationStatusAsAdmin: (
    consultationId: string,
    status: ConsultationStatus
  ) => Promise<void>;
  refreshAdminData: () => Promise<void>;
  gemstones: GemstoneItem[];
  ringSettings: RingSetting[];
  jewelryCollections: JewelryPiece[];
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'gemstone_atelier_cart_v1';

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned || `id_${Date.now()}`;
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return sanitizeId(`${prefix}_${Date.now()}_${rand}`);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [wishlist, setWishlist] = useState<WishlistDoc[]>([]);
  const [savedDesigns, setSavedDesigns] = useState<SavedDesignDoc[]>([]);
  const [orders, setOrders] = useState<OrderDoc[]>([]);
  const [consultations, setConsultations] = useState<ConsultationDoc[]>([]);
  const [adminOrders, setAdminOrders] = useState<OrderDoc[]>([]);
  const [adminConsultations, setAdminConsultations] = useState<ConsultationDoc[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [toast, setToast] = useState<string | null>(null);

  const formatPrice = useCallback(
    (usdAmount: number) => {
      const cfg = CURRENCY_RATES[currency];
      const converted = Math.round(usdAmount * cfg.rate);
      return `${cfg.symbol}${converted.toLocaleString()}`;
    },
    [currency]
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read issues
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write issues
    }
  }, [cart]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const isAdmin = useMemo(
    () => Boolean(user?.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL),
    [user]
  );

  const ensureUserProfile = useCallback(async (u: User) => {
    const profilePath = `users/${u.uid}`;
    const ref = doc(db, 'users', u.uid);
    try {
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        const payload = {
          uid: u.uid,
          displayName: (u.displayName || u.email?.split('@')[0] || 'Client').trim().slice(0, 100),
          email: (u.email || '').trim().slice(0, 160),
          photoURL: (u.photoURL || '').slice(0, 500),
          phone: '',
          shippingAddress: '',
          ringSize: '6',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(ref, payload);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, profilePath);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      if (nextUser) {
        try {
          await ensureUserProfile(nextUser);
        } catch (err) {
          console.error(err);
        }
        setUser(nextUser);
      } else {
        setUser(null);
        setProfile(null);
        setWishlist([]);
        setSavedDesigns([]);
        setOrders([]);
        setConsultations([]);
        setAdminOrders([]);
        setAdminConsultations([]);
      }
      setAuthReady(true);
    });
    return unsub;
  }, [ensureUserProfile]);

  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!authReady || !uid) return;

    const profileRef = doc(db, 'users', uid);
    const unsubProfile = onSnapshot(
      profileRef,
      (snap) => {
        if (snap.exists()) {
          setProfile(snap.data() as UserProfileDoc);
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}`)
    );

    const wishlistPath = `users/${uid}/wishlist`;
    const wishlistQ = query(
      collection(db, 'users', uid, 'wishlist'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const unsubWishlist = onSnapshot(
      wishlistQ,
      (snap) => {
        setWishlist(snap.docs.map((d) => d.data() as WishlistDoc));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, wishlistPath)
    );

    const designsPath = `users/${uid}/savedDesigns`;
    const designsQ = query(
      collection(db, 'users', uid, 'savedDesigns'),
      orderBy('updatedAt', 'desc'),
      limit(30)
    );
    const unsubDesigns = onSnapshot(
      designsQ,
      (snap) => {
        setSavedDesigns(snap.docs.map((d) => d.data() as SavedDesignDoc));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, designsPath)
    );

    const ordersQ = query(
      collection(db, 'orders'),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const unsubOrders = onSnapshot(
      ordersQ,
      (snap) => {
        setOrders(snap.docs.map((d) => d.data() as OrderDoc));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
    );

    const consultQ = query(
      collection(db, 'consultations'),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const unsubConsults = onSnapshot(
      consultQ,
      (snap) => {
        setConsultations(snap.docs.map((d) => d.data() as ConsultationDoc));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'consultations')
    );

    return () => {
      unsubProfile();
      unsubWishlist();
      unsubDesigns();
      unsubOrders();
      unsubConsults();
    };
  }, [authReady, uid]);

  const refreshAdminData = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    try {
      const [ordSnap, conSnap] = await Promise.all([
        getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(40))),
        getDocs(query(collection(db, 'consultations'), orderBy('createdAt', 'desc'), limit(40))),
      ]);
      setAdminOrders(ordSnap.docs.map((d) => d.data() as OrderDoc));
      setAdminConsultations(conSnap.docs.map((d) => d.data() as ConsultationDoc));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'orders/consultations');
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (isAdmin && authReady) {
      void refreshAdminData();
    }
  }, [isAdmin, authReady, refreshAdminData]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      await ensureUserProfile(res.user);
      showToast(`Welcome, ${res.user.displayName || 'Client'}`);
      return res.user;
    } catch (err) {
      console.error('Sign in failed:', err);
      showToast('Sign-in was cancelled or blocked by popup settings.');
      return null;
    }
  }, [ensureUserProfile, showToast]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    showToast('Signed out of your Gemstone account.');
  }, [showToast]);

  const updateProfileDetails = useCallback(
    async (updates: {
      displayName: string;
      phone: string;
      shippingAddress: string;
      ringSize: string;
    }) => {
      if (!auth.currentUser) return;
      const currentUid = auth.currentUser.uid;
      const path = `users/${currentUid}`;
      try {
        await updateDoc(doc(db, 'users', currentUid), {
          displayName: updates.displayName.trim().slice(0, 100) || 'Client',
          phone: updates.phone.trim().slice(0, 30),
          shippingAddress: updates.shippingAddress.trim().slice(0, 300),
          ringSize: updates.ringSize.trim().slice(0, 10),
          updatedAt: serverTimestamp(),
        });
        showToast('Account profile saved.');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (itemId: string) => wishlist.some((w) => w.itemId === itemId),
    [wishlist]
  );

  const toggleWishlistGemstone = useCallback(
    async (gem: GemstoneItem) => {
      const currentUser = auth.currentUser ?? (await signInWithGoogle());
      if (!currentUser) return;
      const docId = sanitizeId(`gem_${gem.id}`);
      const path = `users/${currentUser.uid}/wishlist/${docId}`;
      const ref = doc(db, 'users', currentUser.uid, 'wishlist', docId);
      const exists = wishlist.some((w) => w.id === docId || w.itemId === gem.id);
      try {
        if (exists) {
          await deleteDoc(ref);
          showToast('Removed from your saved vault.');
        } else {
          await ensureUserProfile(currentUser);
          await setDoc(ref, {
            id: docId,
            userId: currentUser.uid,
            itemType: 'gemstone',
            itemId: sanitizeId(gem.id),
            title: gem.title.slice(0, 140),
            subtitle: `${gem.origin} · ${gem.carat.toFixed(2)} ct · ${gem.certification}`.slice(
              0,
              140
            ),
            price: gem.price,
            imageUrl: (gem.imageUrl || '').slice(0, 300),
            createdAt: serverTimestamp(),
          });
          showToast('Saved gemstone to your wishlist.');
        }
      } catch (error) {
        handleFirestoreError(error, exists ? OperationType.DELETE : OperationType.CREATE, path);
      }
    },
    [wishlist, ensureUserProfile, signInWithGoogle, showToast]
  );

  const toggleWishlistJewelry = useCallback(
    async (piece: JewelryPiece) => {
      const currentUser = auth.currentUser ?? (await signInWithGoogle());
      if (!currentUser) return;
      const docId = sanitizeId(`jwl_${piece.id}`);
      const path = `users/${currentUser.uid}/wishlist/${docId}`;
      const ref = doc(db, 'users', currentUser.uid, 'wishlist', docId);
      const exists = wishlist.some((w) => w.id === docId || w.itemId === piece.id);
      try {
        if (exists) {
          await deleteDoc(ref);
          showToast('Removed from your saved vault.');
        } else {
          await ensureUserProfile(currentUser);
          await setDoc(ref, {
            id: docId,
            userId: currentUser.uid,
            itemType: 'jewelry',
            itemId: sanitizeId(piece.id),
            title: piece.title.slice(0, 140),
            subtitle: `${piece.collection} · ${piece.metalLabel}`.slice(0, 140),
            price: piece.price,
            imageUrl: piece.imageUrl.slice(0, 300),
            createdAt: serverTimestamp(),
          });
          showToast('Saved piece to your wishlist.');
        }
      } catch (error) {
        handleFirestoreError(error, exists ? OperationType.DELETE : OperationType.CREATE, path);
      }
    },
    [wishlist, ensureUserProfile, signInWithGoogle, showToast]
  );

  const saveRingDesign = useCallback(
    async (input: {
      name: string;
      gemstone: GemstoneItem;
      setting: RingSetting;
      metal: MetalKey;
      ringSize: string;
      engraving: string;
    }) => {
      const currentUser = auth.currentUser ?? (await signInWithGoogle());
      if (!currentUser) return null;
      await ensureUserProfile(currentUser);

      const id = makeDocId('design');
      const settingPrice = input.setting.basePrice + METAL_META[input.metal].priceDelta;
      const totalPrice = input.gemstone.price + settingPrice;
      const path = `users/${currentUser.uid}/savedDesigns/${id}`;

      const payload = {
        id,
        userId: currentUser.uid,
        name: (input.name.trim() || `${input.gemstone.type} ${input.setting.style}`).slice(0, 100),
        gemstoneId: sanitizeId(input.gemstone.id),
        gemstoneTitle: input.gemstone.title.slice(0, 140),
        gemstonePrice: input.gemstone.price,
        settingId: sanitizeId(input.setting.id),
        settingTitle: input.setting.title.slice(0, 140),
        settingPrice,
        metal: input.metal,
        ringSize: input.ringSize.trim().slice(0, 10) || '6',
        engraving: input.engraving.trim().slice(0, 24),
        totalPrice,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'users', currentUser.uid, 'savedDesigns', id), payload);
        showToast('Custom ring design saved to your account.');
        return { ...payload, createdAt: undefined, updatedAt: undefined };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [ensureUserProfile, signInWithGoogle, showToast]
  );

  const deleteSavedDesign = useCallback(
    async (designId: string) => {
      if (!auth.currentUser) return;
      const safeId = sanitizeId(designId);
      const path = `users/${auth.currentUser.uid}/savedDesigns/${safeId}`;
      try {
        await deleteDoc(doc(db, 'users', auth.currentUser.uid, 'savedDesigns', safeId));
        showToast('Saved ring design deleted.');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [showToast]
  );

  const addToCart = useCallback(
    (item: CartItem) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.cartKey === item.cartKey);
        if (existing) {
          return prev.map((c) =>
            c.cartKey === item.cartKey ? { ...c, quantity: Math.min(5, c.quantity + 1) } : c
          );
        }
        return [...prev, item];
      });
      setCartOpen(true);
      showToast(`Added "${item.title}" to your bag.`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const placeOrder = useCallback(
    async (input: {
      customerName: string;
      customerEmail: string;
      customerPhone: string;
      shippingAddress: string;
      paymentMethod: 'card' | 'wire' | 'cod';
      notes: string;
    }) => {
      if (cart.length === 0) return null;
      const currentUser = auth.currentUser ?? (await signInWithGoogle());
      if (!currentUser) return null;
      await ensureUserProfile(currentUser);

      const id = makeDocId('ord');
      const orderNumber = `GEM-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      const boundedItems: OrderItemSummary[] = cart.slice(0, 20).map((c) => ({
        title: c.title.slice(0, 120),
        subtitle: c.subtitle.slice(0, 120),
        quantity: Math.max(1, Math.min(10, c.quantity)),
        unitPrice: c.price,
        itemType: c.itemType,
      }));
      const subtotal = boundedItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
      const shippingFee = 0;
      const totalAmount = subtotal + shippingFee;

      const payload = {
        id,
        orderNumber,
        userId: currentUser.uid,
        customerName: input.customerName.trim().slice(0, 100),
        customerEmail: input.customerEmail.trim().slice(0, 160),
        customerPhone: input.customerPhone.trim().slice(0, 30),
        shippingAddress: input.shippingAddress.trim().slice(0, 300),
        paymentMethod: input.paymentMethod,
        status: 'confirmed' as const,
        items: boundedItems,
        subtotal,
        shippingFee,
        totalAmount,
        notes: input.notes.trim().slice(0, 400),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'orders', id), payload);
        clearCart();
        showToast(`Order ${orderNumber} confirmed.`);
        return { ...payload, createdAt: undefined, updatedAt: undefined };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `orders/${id}`);
      }
    },
    [cart, clearCart, ensureUserProfile, signInWithGoogle, showToast]
  );

  const bookConsultation = useCallback(
    async (input: {
      clientName: string;
      clientEmail: string;
      clientPhone: string;
      jewelryType: ConsultationDoc['jewelryType'];
      gemstonePreference: string;
      budgetRange: ConsultationDoc['budgetRange'];
      preferredDate: string;
      notes: string;
    }) => {
      const currentUser = auth.currentUser ?? (await signInWithGoogle());
      if (!currentUser) return null;
      await ensureUserProfile(currentUser);

      const id = makeDocId('con');
      const payload = {
        id,
        userId: currentUser.uid,
        clientName: input.clientName.trim().slice(0, 100),
        clientEmail: input.clientEmail.trim().slice(0, 160),
        clientPhone: input.clientPhone.trim().slice(0, 30),
        jewelryType: input.jewelryType,
        gemstonePreference: input.gemstonePreference.trim().slice(0, 80),
        budgetRange: input.budgetRange,
        preferredDate: input.preferredDate.trim().slice(0, 20),
        notes: input.notes.trim().slice(0, 800),
        status: 'requested' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'consultations', id), payload);
        showToast('Bespoke consultation request confirmed.');
        return { ...payload, createdAt: undefined, updatedAt: undefined };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `consultations/${id}`);
      }
    },
    [ensureUserProfile, signInWithGoogle, showToast]
  );

  const cancelConsultation = useCallback(
    async (consultationId: string) => {
      if (!auth.currentUser) return;
      const safeId = sanitizeId(consultationId);
      try {
        await updateDoc(doc(db, 'consultations', safeId), {
          status: 'cancelled',
          updatedAt: serverTimestamp(),
        });
        showToast('Consultation cancelled.');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `consultations/${safeId}`);
      }
    },
    [showToast]
  );

  const updateOrderStatusAsAdmin = useCallback(
    async (orderId: string, status: OrderStatus) => {
      if (!isAdmin) return;
      const safeId = sanitizeId(orderId);
      try {
        await updateDoc(doc(db, 'orders', safeId), {
          status,
          updatedAt: serverTimestamp(),
        });
        await refreshAdminData();
        showToast(`Order status updated to ${status}.`);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `orders/${safeId}`);
      }
    },
    [isAdmin, refreshAdminData, showToast]
  );

  const updateConsultationStatusAsAdmin = useCallback(
    async (consultationId: string, status: ConsultationStatus) => {
      if (!isAdmin) return;
      const safeId = sanitizeId(consultationId);
      try {
        await updateDoc(doc(db, 'consultations', safeId), {
          status,
          updatedAt: serverTimestamp(),
        });
        await refreshAdminData();
        showToast(`Consultation marked ${status}.`);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `consultations/${safeId}`);
      }
    },
    [isAdmin, refreshAdminData, showToast]
  );

  const value: StoreContextValue = {
    user,
    authReady,
    isAdmin,
    profile,
    wishlist,
    savedDesigns,
    orders,
    consultations,
    adminOrders,
    adminConsultations,
    cart,
    cartOpen,
    setCartOpen,
    currency,
    setCurrency,
    formatPrice,
    toast,
    showToast,
    signInWithGoogle,
    signOutUser,
    updateProfileDetails,
    isWishlisted,
    toggleWishlistGemstone,
    toggleWishlistJewelry,
    saveRingDesign,
    deleteSavedDesign,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    placeOrder,
    bookConsultation,
    cancelConsultation,
    updateOrderStatusAsAdmin,
    updateConsultationStatusAsAdmin,
    refreshAdminData,
    gemstones: GEMSTONES,
    ringSettings: RING_SETTINGS,
    jewelryCollections: JEWELRY_COLLECTIONS,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
