import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

export type UserRole = "parent" | "aww" | "supervisor" | "cdpo";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  role: UserRole | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, role: UserRole, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  setDemoRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchRole(session.user.id);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchRole(session.user.id);
      } else {
        setRole(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchRole(userId: string) {
    try {
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .single();
      setRole((data?.role as UserRole) ?? null);
    } catch {
      setRole(null);
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async function signUp(email: string, password: string, role: UserRole, fullName: string) {
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) throw error;
    if (data.user) {
      // Only 'parent' role can be self-assigned; other roles require admin assignment
      if (role === "parent") {
        await supabase.from("user_roles").insert({ user_id: data.user.id, role });
      } else {
        // Non-parent roles must be assigned by a supervisor/CDPO via the assign_user_role RPC
        const { error: roleError } = await supabase.rpc("assign_user_role", {
          _user_id: data.user.id,
          _role: role,
        });
        if (roleError) throw new Error("Role assignment requires approval from a supervisor or CDPO.");
      }
      await supabase.from("profiles").insert({ id: data.user.id, full_name: fullName });
      setRole(role);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    setRole(null);
  }

  function setDemoRole(demoRole: UserRole) {
    setRole(demoRole);
    setLoading(false);
  }

  return (
    <AuthContext.Provider value={{ user, session, role, loading, signIn, signUp, signOut, setDemoRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
