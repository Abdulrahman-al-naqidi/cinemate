import { Link, useParams } from "react-router";
import { getMovie, posterUrl } from "../api/tmdb";
import { useRemote } from "../hooks/useRemote";
import Spinner from "../components/Spinner";
import ErrorNote from "../components/ErrorNote";

export default function Details() {
  const { id } = useParams();
  const { data: film, pending, failure } = useRemote(
    (signal) => getMovie(id, signal),
    [id]
  );

  if (pending) return <Spinner />;
  if (failure) return <ErrorNote message={failure} />;

  const image = posterUrl(film.poster_path);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link
        to="/"
        className="text-sm font-semibold text-rose-600 hover:underline dark:text-rose-400"
      >
        &larr; Back to list
      </Link>

      <div className="mt-6 flex flex-col gap-8 md:flex-row">
        {image && (
          <img
            src={image}
            alt={film.title}
            className="w-full rounded-xl shadow-lg md:w-72"
          />
        )}
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold">{film.title}</h1>
          {film.tagline && (
            <p className="italic text-zinc-500">{film.tagline}</p>
          )}
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            {film.overview}
          </p>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-zinc-500">Release date</dt>
              <dd className="font-semibold">{film.release_date}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Rating</dt>
              <dd className="font-semibold">
                {film.vote_average?.toFixed(1)} / 10
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </main>
  );
}
