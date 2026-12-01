export default function ErrorNote({ message }) {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-xl border border-rose-300 bg-rose-50 p-6 text-center text-rose-800 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200">
      <p className="font-semibold">Something went wrong</p>
      <p className="mt-1 text-sm">{message}</p>
    </div>
  );
}
