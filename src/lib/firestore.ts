import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  orderBy,
  serverTimestamp,
  deleteDoc
} from 'firebase/firestore';
import { db } from './firebase';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  lastLogin: any;
  role: 'user' | 'admin';
}

// User Profile Operations
export const syncUser = async (user: any) => {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  const userData = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    lastLogin: serverTimestamp(),
    role: userSnap.exists() ? (userSnap.data() as UserProfile).role : 'user'
  };

  await setDoc(userRef, userData, { merge: true });
  return userData;
};

// Cart Operations
export const saveCart = async (uid: string, items: any[]) => {
  const cartRef = doc(db, 'carts', uid);
  await setDoc(cartRef, { items, updatedAt: serverTimestamp() });
};

export const getCart = async (uid: string) => {
  const cartRef = doc(db, 'carts', uid);
  const cartSnap = await getDoc(cartRef);
  if (cartSnap.exists()) {
    return cartSnap.data().items || [];
  }
  return [];
};

export const clearCartFirestore = async (uid: string) => {
  const cartRef = doc(db, 'carts', uid);
  await deleteDoc(cartRef);
};

// Order Operations
export const saveOrder = async (uid: string, orderData: any) => {
  const orderRef = doc(collection(db, 'orders'));
  const fullOrder = {
    ...orderData,
    id: orderRef.id,
    uid,
    createdAt: serverTimestamp(),
    status: 'pending'
  };
  await setDoc(orderRef, fullOrder);
  return fullOrder;
};

export const getOrders = async (uid: string) => {
  const ordersRef = collection(db, 'orders');
  const q = query(ordersRef, where('uid', '==', uid), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data());
};

// Settings Operations
export const getUserSettings = async (uid: string) => {
  const settingsRef = doc(db, 'settings', uid);
  const snap = await getDoc(settingsRef);
  if (snap.exists()) {
    return snap.data();
  }
  return { notifications: true, smsAlerts: false, emailAlerts: true, preferredCurrency: 'USD' };
};

export const updateUserSettings = async (uid: string, settings: any) => {
  const settingsRef = doc(db, 'settings', uid);
  await setDoc(settingsRef, { ...settings, updatedAt: serverTimestamp() }, { merge: true });
};

// Addresses Operations
export const getUserAddresses = async (uid: string) => {
  const addrRef = collection(db, `users/${uid}/addresses`);
  const q = query(addrRef, orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const saveUserAddress = async (uid: string, address: any) => {
  const addrRef = doc(collection(db, `users/${uid}/addresses`));
  const fullAddress = { ...address, id: addrRef.id, createdAt: serverTimestamp() };
  await setDoc(addrRef, fullAddress);
  return fullAddress;
};

export const deleteUserAddress = async (uid: string, addressId: string) => {
  const addrRef = doc(db, `users/${uid}/addresses`, addressId);
  await deleteDoc(addrRef);
};

// Billing Operations
export const getBillingHistory = async (uid: string) => {
  // Billing history relies on orders for now
  const orders = await getOrders(uid);
  return orders;
};
