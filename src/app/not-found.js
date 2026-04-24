import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center md:px-8">
        <p className="text-sm font-semibold text-slate-500">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          The page you’re looking for doesn’t exist (or was moved).
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go back home
        </Link>
      </div>
    </main>
  );
}

