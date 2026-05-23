import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-7xl font-bold tracking-tight bg-gradient-to-br from-zinc-100 to-zinc-500 bg-clip-text text-transparent mb-4">
          404
        </p>
        <h1 className="text-xl font-semibold text-zinc-200 mb-2">
          Page not found
        </h1>
        <p className="text-sm text-zinc-500 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-medium transition-all duration-200 hover:bg-violet-500 hover:shadow-[0_0_30px_rgba(167,139,250,0.15)] hover:-translate-y-px active:translate-y-0"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
