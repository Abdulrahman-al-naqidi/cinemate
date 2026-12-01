import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { getMovieDetails, imageUrl } from "../api/tmdb";
import { useRemote } from "../hooks/useRemote";
import Spinner from "../components/Spinner";
import ErrorNote from "../components/ErrorNote";
import {
  formatDate,
  formatMoney,
  formatNumber,
  formatRuntime,
  formatScore,
  formatYear,
  languageName,
  regionName,
} from "../lib/format";

function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1 text-sm font-semibold text-rose-600 hover:underline dark:text-rose-400"
    >
      &larr; Back to list
    </Link>
  );
}

function Chip({ children }) {
  return (
    <span className="rounded-full bg-rose-600/10 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
      {children}
    </span>
  );
}

function Fact({ label, children }) {
  if (children === null || children === undefined || children === "") {
    return null;
  }
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-zinc-200 py-1.5 last:border-0 dark:border-zinc-800">
      <dt className="text-zinc-500">{label}</dt>
      <dd className="text-right font-semibold">{children}</dd>
    </div>
  );
}

export default function Details() {
  const { id } = useParams();
  const { data: film, pending, failure } = useRemote(
    (signal) => getMovieDetails(id, signal),
    [id]
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  useEffect(() => {
    if (film?.title) document.title = `${film.title} · Cinemate`;
    return () => {
      document.title = "Cinemate";
    };
  }, [film]);

  if (pending) return <Spinner />;

  if (failure) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8">
        <BackLink />
        <ErrorNote message={failure} />
      </main>
    );
  }

  const backdrop = imageUrl(film.backdrop_path, "w1280");
  const poster = imageUrl(film.poster_path, "w500");
  const cast = (film.credits?.cast ?? []).slice(0, 10);
  const crew = film.credits?.crew ?? [];
  const directors = crew.filter((person) => person.job === "Director");
  const trailer = (film.videos?.results ?? []).find(
    (video) =>
      video.site === "YouTube" &&
      (video.type === "Trailer" || video.type === "Teaser")
  );
  const recommendations = (film.recommendations?.results ?? []).slice(0, 6);
  const genres = film.genres ?? [];
  const companies = film.production_companies ?? [];
  const countries = film.production_countries ?? [];
  const languages = film.spoken_languages ?? [];
  const score = formatScore(film.vote_average);
  const year = formatYear(film.release_date);
  const runtime = formatRuntime(film.runtime);

  return (
    <main className="pb-14">
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-64 overflow-hidden md:h-96">
          {backdrop ? (
            <img
              src={backdrop}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover opacity-40 dark:opacity-25"
            />
          ) : (
            <div className="h-full w-full bg-zinc-300 dark:bg-zinc-800" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-zinc-100 via-zinc-100/80 to-zinc-100/10 dark:from-zinc-950 dark:via-zinc-950/80 dark:to-zinc-950/10" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pt-6 md:pt-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end">
            <div className="w-36 shrink-0 sm:w-44 md:w-64">
              {poster ? (
                <img
                  src={poster}
                  alt={`${film.title} poster`}
                  className="w-full rounded-xl shadow-2xl ring-1 ring-black/10"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center rounded-xl bg-zinc-200 text-sm text-zinc-500 dark:bg-zinc-800">
                  No poster
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
                {film.title}
              </h1>
              {film.original_title && film.original_title !== film.title && (
                <p className="text-sm text-zinc-500">
                  Original title: {film.original_title}
                </p>
              )}
              {film.tagline && (
                <p className="text-base italic text-zinc-600 dark:text-zinc-400 md:text-lg">
                  {film.tagline}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {score && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-semibold text-zinc-900 shadow-sm dark:bg-zinc-900 dark:text-zinc-100">
                    <span className="text-amber-500">&#9733;</span>
                    {score}
                    <span className="font-normal text-zinc-500">/10</span>
                  </span>
                )}
                {film.vote_count > 0 && (
                  <span>{formatNumber(film.vote_count)} votes</span>
                )}
                {year && <span>{year}</span>}
                {runtime && <span>{runtime}</span>}
                {film.status && (
                  <span className="rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {film.status}
                  </span>
                )}
              </div>

              {genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <Chip key={genre.id}>{genre.name}</Chip>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {trailer && (
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
                  >
                    Watch trailer
                  </a>
                )}
                {film.homepage && (
                  <a
                    href={film.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold transition hover:border-rose-400 hover:text-rose-600 dark:border-zinc-700 dark:hover:text-rose-400"
                  >
                    Official site
                  </a>
                )}
                <BackLink />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl space-y-12 px-4">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-3 text-xl font-bold">Overview</h2>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              {film.overview || "No overview available for this movie yet."}
            </p>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-zinc-900">
              <h2 className="mb-3 text-lg font-bold">Details</h2>
              <dl className="text-sm">
                <Fact label="Status">{film.status}</Fact>
                <Fact label="Release date">{formatDate(film.release_date)}</Fact>
                <Fact label="Runtime">{runtime}</Fact>
                <Fact label="Rating">{score ? `${score} / 10` : null}</Fact>
                <Fact label="Votes">{formatNumber(film.vote_count)}</Fact>
                <Fact label="Popularity">
                  {formatNumber(Math.round(film.popularity ?? 0))}
                </Fact>
                <Fact label="Original title">{film.original_title}</Fact>
                <Fact label="Original language">
                  {languageName(film.original_language)}
                </Fact>
                <Fact label="Director">
                  {directors.length > 0
                    ? directors.map((person) => person.name).join(", ")
                    : null}
                </Fact>
                <Fact label="Budget">{formatMoney(film.budget)}</Fact>
                <Fact label="Revenue">{formatMoney(film.revenue)}</Fact>
                <Fact label="TMDB ID">
                  <span className="font-mono">{film.id}</span>
                </Fact>
              </dl>
            </div>
          </aside>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {cast.length > 0 && (
              <>
                <h2 className="mb-4 text-xl font-bold">Top cast</h2>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {cast.map((person) => {
                    const photo = imageUrl(person.profile_path, "w185");
                    return (
                      <li
                        key={person.credit_id ?? person.id}
                        className="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-zinc-900"
                      >
                        {photo ? (
                          <img
                            src={photo}
                            alt={person.name}
                            loading="lazy"
                            className="aspect-[2/3] w-full object-cover"
                          />
                        ) : (
                          <div className="flex aspect-[2/3] w-full items-center justify-center bg-zinc-200 text-xs text-zinc-500 dark:bg-zinc-800">
                            No photo
                          </div>
                        )}
                        <div className="p-2">
                          <p className="truncate text-sm font-semibold">
                            {person.name}
                          </p>
                          <p className="truncate text-xs text-zinc-500">
                            {person.character || "—"}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>

          <aside className="space-y-6">
            {companies.length > 0 && (
              <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-zinc-900">
                <h2 className="mb-3 text-lg font-bold">Production</h2>
                <ul className="space-y-3 text-sm">
                  {companies.map((company) => {
                    const logo = imageUrl(company.logo_path, "w92");
                    return (
                      <li key={company.id} className="flex items-center gap-3">
                        {logo && (
                          <img
                            src={logo}
                            alt=""
                            loading="lazy"
                            className="h-7 w-14 shrink-0 object-contain"
                          />
                        )}
                        <span className="min-w-0">
                          <span className="block truncate font-semibold">
                            {company.name}
                          </span>
                          {company.origin_country && (
                            <span className="text-xs text-zinc-500">
                              {regionName(company.origin_country)}
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {(countries.length > 0 || languages.length > 0) && (
              <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-zinc-900">
                {countries.length > 0 && (
                  <>
                    <h2 className="mb-2 text-lg font-bold">Countries</h2>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {countries.map((country) => (
                        <Chip key={country.iso_3166_1}>
                          {country.name || regionName(country.iso_3166_1)}
                        </Chip>
                      ))}
                    </div>
                  </>
                )}
                {languages.length > 0 && (
                  <>
                    <h2 className="mb-2 text-lg font-bold">Languages</h2>
                    <div className="flex flex-wrap gap-2">
                      {languages.map((language) => (
                        <Chip key={language.iso_639_1}>
                          {language.english_name || language.name}
                        </Chip>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </aside>
        </div>

        {recommendations.length > 0 && (
          <div>
            <h2 className="mb-4 text-xl font-bold">More like this</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {recommendations.map((movie) => {
                const thumb = imageUrl(movie.poster_path, "w342");
                return (
                  <Link
                    key={movie.id}
                    to={`/movies/${movie.id}`}
                    className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900"
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={movie.title}
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-[2/3] w-full items-center justify-center bg-zinc-200 text-xs text-zinc-500 dark:bg-zinc-800">
                        No poster
                      </div>
                    )}
                    <div className="p-2">
                      <p className="truncate text-sm font-semibold group-hover:text-rose-600 dark:group-hover:text-rose-400">
                        {movie.title}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {formatYear(movie.release_date) || "—"}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
