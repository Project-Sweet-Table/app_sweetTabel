"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearAdminToken,
  getAdminToken,
  setAdminToken,
} from "@/lib/api";
import type { StaffUser } from "@/lib/admin-types";

const ADMIN_USER_KEY = "sweettable_admin_user";

export function useAdminAuth(requireAuth = false) {
  const router = useRouter();
  const [user, setUser] = useState<StaffUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedToken = getAdminToken();
    const rawUser =
      typeof window !== "undefined"
        ? localStorage.getItem(ADMIN_USER_KEY)
        : null;

    if (savedToken) {
      setToken(savedToken);
      if (rawUser) {
        try {
          setUser(JSON.parse(rawUser) as StaffUser);
        } catch {
          setUser(null);
        }
      }
    } else if (requireAuth) {
      router.replace("/admin/login");
    }

    setIsReady(true);
  }, [requireAuth, router]);

  const loginSession = (accessToken: string, staff: StaffUser) => {
    setAdminToken(accessToken);
    if (typeof window !== "undefined") {
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(staff));
    }
    setToken(accessToken);
    setUser(staff);
  };

  const logoutSession = () => {
    clearAdminToken();
    if (typeof window !== "undefined") {
      localStorage.removeItem(ADMIN_USER_KEY);
    }
    setToken(null);
    setUser(null);
    router.push("/admin/login");
  };

  return {
    user,
    token,
    isAuthenticated: Boolean(token),
    isReady,
    loginSession,
    logoutSession,
  };
}