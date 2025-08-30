"use client";

import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  setAuthenticated: (value: boolean) => void;
  checkAuthStatus: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  setAuthenticated: (value: boolean) => set({ isAuthenticated: value }),
  checkAuthStatus: () => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("accessToken")
        : null;
    set({ isAuthenticated: Boolean(token) });
  },
}));

if (typeof window !== "undefined") {
  useAuthStore.getState().checkAuthStatus();
}
