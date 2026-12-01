import { useThemeStore } from "../store/themeStore";

export default function ThemeSwitch() {
  const mode = useThemeStore((s) => s.mode);
  const flip = useThemeStore((s) => s.flip);

  return (
    <button
      onClick={flip}
      aria-label="Toggle color theme"
      className="rounded-full border border-zinc-600 px-3 py-1 text-sm transition hover:bg-zinc-700/40"
    >
      {mode === "dark" ? "Light" : "Dark"}
    </button>
  );
}
