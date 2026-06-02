import React, { createContext, useContext, useEffect, useState } from "react";
import {
  browserLocalPersistence,
  ConfirmationResult,
  onAuthStateChanged,
  RecaptchaVerifier,
  setPersistence,
  signInWithPhoneNumber,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { firebaseAuth, firebaseDb } from "@/integrations/firebase/client";

export type UserRole = "parent" | "aww" | "supervisor" | "cdpo";

interface AuthContextType {
  user: AppUser | null;
  role: UserRole | null;
  loading: boolean;
  sendOtp: (phoneNumber: string, verifier: RecaptchaVerifier) => Promise<void>;
  verifyOtp: (code: string, role: UserRole, fullName?: string) => Promise<UserRole>;
  signOut: () => Promise<void>;
  setDemoRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AppUser {
  id: string;
  email: string | null;
  phoneNumber: string | null;
  user_metadata: {
    full_name?: string;
    phone_number?: string | null;
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  useEffect(() => {
    void setPersistence(firebaseAuth, browserLocalPersistence);

    const unsubscribe = onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
      if (firebaseUser) {
        await hydrateUser(firebaseUser);
      } else {
        setUser(null);
        setRole(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  async function hydrateUser(firebaseUser: FirebaseUser) {
    try {
      const profileRef = doc(firebaseDb, "users", firebaseUser.uid);
      const profileSnap = await getDoc(profileRef);
      const profile = profileSnap.exists() ? profileSnap.data() : null;

      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email,
        phoneNumber: firebaseUser.phoneNumber,
        user_metadata: {
          full_name: profile?.fullName ?? firebaseUser.displayName ?? "",
          phone_number: firebaseUser.phoneNumber,
        },
      });
      setRole((profile?.role as UserRole) ?? null);
    } catch {
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email,
        phoneNumber: firebaseUser.phoneNumber,
        user_metadata: {
          full_name: firebaseUser.displayName ?? "",
          phone_number: firebaseUser.phoneNumber,
        },
      });
      setRole(null);
    } finally {
      setLoading(false);
    }
  }

  async function sendOtp(phoneNumber: string, verifier: RecaptchaVerifier) {
    const normalizedPhone = phoneNumber.startsWith("+91") ? phoneNumber : `+91${phoneNumber.replace(/\D/g, "")}`;
    const result = await signInWithPhoneNumber(firebaseAuth, normalizedPhone, verifier);
    setConfirmationResult(result);
  }

  async function verifyOtp(code: string, selectedRole: UserRole, fullName?: string) {
    if (!confirmationResult) {
      throw new Error("Please request an OTP first.");
    }

    const credential = await confirmationResult.confirm(code);
    const firebaseUser = credential.user;
    const profileRef = doc(firebaseDb, "users", firebaseUser.uid);
    const profileSnap = await getDoc(profileRef);
    const existingProfile = profileSnap.exists() ? profileSnap.data() : null;
    const resolvedRole = (existingProfile?.role as UserRole | undefined) ?? selectedRole;

    await setDoc(
      profileRef,
      {
        fullName: existingProfile?.fullName ?? fullName?.trim() ?? "",
        phoneNumber: firebaseUser.phoneNumber,
        role: resolvedRole,
        updatedAt: new Date().toISOString(),
      },
      { merge: true },
    );

    setConfirmationResult(null);
    await hydrateUser(firebaseUser);
    return resolvedRole;
  }

  async function signOut() {
    await firebaseSignOut(firebaseAuth);
    setUser(null);
    setRole(null);
  }

  function setDemoRole(demoRole: UserRole) {
    setUser({
      id: `demo-${demoRole}`,
      email: null,
      phoneNumber: null,
      user_metadata: {
        full_name: "Demo User",
        phone_number: null,
      },
    });
    setRole(demoRole);
    setLoading(false);
  }

  return (
    <AuthContext.Provider value={{ user, role, loading, sendOtp, verifyOtp, signOut, setDemoRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
