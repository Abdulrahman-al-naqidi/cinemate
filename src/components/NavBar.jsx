import { Link, NavLink } from "react-router";
import ThemeSwitch from "./ThemeSwitch";

const linkClass = ({ isActive }) =>
  `transition hover:text-rose-400 ${isActive ? "text-rose-400" : ""}`;

export default function NavBar() {
  return (
    <header className="sticky top-0 z-10 bg-zinc-900 text-zinc-100 shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-extrabold tracking-tight">
          Cine<span className="text-rose-500">mate</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" end className={linkClass}>
            Popular
          </NavLink>
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}
