import { Link } from "react-router";
import { posterUrl } from "../api/tmdb";

export default function PosterCard({ film }) {
  const image = posterUrl(film.poster_path);

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:bg-zinc-900">
      {image ? (
        <img src={image} alt={film.title} loading="lazy" className="w-full" />
      ) : (
        <div className="flex aspect-[2/3] items-center justify-center bg-zinc-200 text-zinc-500 dark:bg-zinc-800">
          No poster
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-bold leading-snug">{film.title}</h2>
        <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
          {film.overview}
        </p>
        <Link
          to={`/movies/${film.id}`}
          className="mt-auto pt-2 text-sm font-semibold text-rose-600 hover:underline dark:text-rose-400"
        >
          View details &rarr;
        </Link>
      </div>
    </article>
  );
}
