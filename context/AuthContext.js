import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  getStoredUser,
  saveUser,
  clearStoredUser,
  sendVerificationEmail,
  getAccountInfo,
} from '../services/firebase';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const stored = await getStoredUser();
      setUser(stored);
      setLoading(false);
    };
    checkUser();
  }, []);

  const login = async (email, password) => {
    // 1. Sign in
    const u = await signInWithEmailAndPassword(email, password);

    // 2. Check if email is verified (REST API doesn't return this in sign-in response)
    const account = await getAccountInfo(u.token);

    if (!account.emailVerified) {
      // 3. Resend verification email and block login
      await sendVerificationEmail(u.token);
      throw new Error(
        'Email not verified. A new verification link has been sent to your inbox. Please check your email and click the link before signing in.'
      );
    }

    // 4. Save and proceed
    await saveUser(u);
    setUser(u);
  };

  const register = async (email, password) => {
    // 1. Create account
    const u = await createUserWithEmailAndPassword(email, password);

    // 2. Send verification email immediately
    await sendVerificationEmail(u.token);

    // 3. Don't auto-login — force verification first
    await clearStoredUser();

    return {
      message:
        'Account created! A verification email has been sent. Please verify your email before signing in.',
    };
  };

  const logout = async () => {
    await signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};