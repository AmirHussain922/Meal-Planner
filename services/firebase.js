import AsyncStorage from '@react-native-async-storage/async-storage';

const API_KEY = "AIzaSyA_tJNFPj8UwpXT51PD_pAC6t9EUY03bx0";
const authUrl = (endpoint) => `https://identitytoolkit.googleapis.com/v1/accounts:${endpoint}?key=${API_KEY}`;

// ==============================
// SIGN IN
// ==============================
export const signInWithEmailAndPassword = async (email, password) => {
  const res = await fetch(authUrl('signInWithPassword'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);

  return {
    uid: data.localId,
    email: data.email,
    token: data.idToken,
    refreshToken: data.refreshToken,
  };
};

// ==============================
// SIGN UP
// ==============================
export const createUserWithEmailAndPassword = async (email, password) => {
  const res = await fetch(authUrl('signUp'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);

  return {
    uid: data.localId,
    email: data.email,
    token: data.idToken,
    refreshToken: data.refreshToken,
  };
};

// ==============================
// GET ACCOUNT INFO (includes emailVerified)
// ==============================
export const getAccountInfo = async (idToken) => {
  const res = await fetch(authUrl('lookup'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);

  const user = data.users?.[0];
  if (!user) throw new Error('User not found');

  return {
    uid: user.localId,
    email: user.email,
    emailVerified: user.emailVerified, // ← this is what we need!
    displayName: user.displayName,
    photoUrl: user.photoUrl,
  };
};

// ==============================
// SEND VERIFICATION EMAIL
// ==============================
export const sendVerificationEmail = async (idToken) => {
  const res = await fetch(authUrl('sendOobCode'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ requestType: 'VERIFY_EMAIL', idToken }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data;
};

// ==============================
// ASYNC STORAGE HELPERS
// ==============================
export const getStoredUser = async () => {
  const user = await AsyncStorage.getItem('auth_user');
  return user ? JSON.parse(user) : null;
};

export const saveUser = async (user) => {
  await AsyncStorage.setItem('auth_user', JSON.stringify(user));
};

export const clearStoredUser = async () => {
  await AsyncStorage.removeItem('auth_user');
};

export const signOut = async () => {
  await clearStoredUser();
};