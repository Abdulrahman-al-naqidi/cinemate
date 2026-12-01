export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-zinc-300 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
      <p>
        Movie data provided by TMDB &middot; {new Date().getFullYear()} Cinemate
      </p>
    </footer>
  );
}
