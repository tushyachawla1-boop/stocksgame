import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1a1c23] text-white p-6 text-center">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="text-zinc-400 mb-6">The page you are looking for does not exist in Cash & Crumbs.</p>
      <Link href="/" className="px-6 py-3 rounded-xl bg-amber-500 font-bold text-slate-900 hover:bg-amber-400 transition-colors">
        Return to Café
      </Link>
    </div>
  );
}
