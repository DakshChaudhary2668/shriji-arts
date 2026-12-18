"use client";
import { create } from "zustand";
export const useUi = create<{
  drawer: "search" | "cart" | "menu" | null;
  open: (drawer: "search" | "cart" | "menu" | null) => void;
}>((set) => ({ drawer: null, open: (drawer) => set({ drawer }) }));
