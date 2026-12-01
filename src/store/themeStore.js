import { create } from "zustand";

const KEY = "cinemate-theme";

const detect = () => {
  const saved = localStorage.getItem(KEY);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const apply = (mode) => {
  document.documentElement.classList.toggle("dark", mode === "dark");
  localStorage.setItem(KEY, mode);
};

const initial = detect();
apply(initial);

export const useThemeStore = create((set, get) => ({
  mode: initial,
  flip: () => {
    const next = get().mode === "dark" ? "light" : "dark";
    apply(next);
    set({ mode: next });
  },
}));
