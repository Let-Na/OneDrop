import { useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider, 
  signOut, 
  User 
} from 'firebase/auth';
import { auth } from '../lib/firebase';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for redirect result on mount
    getRedirectResult(auth).catch((error) => {
      console.error("Redirect Login Error:", error);
    });

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      // Switch to redirect flow as requested
      await signInWithRedirect(auth, provider);
    } catch (error) {
      console.error("Login Error:", error);
      // Fallback to popup if redirect fails immediately (though rare)
    }
  };

  const logout = () => signOut(auth);

  return { user, loading, login, logout };
}
