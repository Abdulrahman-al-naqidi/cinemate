import { getPopular } from "../api/tmdb";
import { useRemote } from "../hooks/useRemote";
import PosterCard from "../components/PosterCard";
import Spinner from "../components/Spinner";
import ErrorNote from "../components/ErrorNote";

export default function Popular() {
  const { data, pending, failure } = useRemote((signal) => getPopular(signal), []);

  if (pending) return <Spinner />;
  if (failure) return <ErrorNote message={failure} />;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-extrabold">Popular Movies</h1>
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((film) => (
          <PosterCard key={film.id} film={film} />
        ))}
      </section>
    </main>
  );
}
