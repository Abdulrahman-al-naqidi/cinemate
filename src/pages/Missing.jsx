import { Link } from "react-router";

export default function Missing() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-6xl font-extrabold text-rose-600">404</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        This page does not exist.
      </p>
      <Link
        to="/"
        className="rounded-full bg-rose-600 px-5 py-2 font-semibold text-white hover:bg-rose-700"
      >
        Go home
      </Link>
    </main>
  );
}
