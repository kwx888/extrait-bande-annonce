import Image from "next/image";
import Link from "next/link";

import TrendingMovies from "./components/TrendingMovies";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-white text-black dark:bg-black dark:text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 dark:bg-black/90 border-b border-zinc-800">

        <div className="w-full flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="EXTRAIT"
              width={60}
              height={60}
              priority
            />

            <div>
              <h1 className="text-2xl font-bold text-orange-500">
                EXTRAIT
              </h1>

              <p className="text-xs text-zinc-400">
                Films • Séries • Anime
              </p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 font-medium">

            <Link href="/" className="hover:text-orange-500">
              Accueil
            </Link>

            <Link href="/films" className="hover:text-orange-500">
              Films
            </Link>

            <Link href="/series" className="hover:text-orange-500">
              Séries
            </Link>

            <Link href="/anime" className="hover:text-orange-500">
              Anime
            </Link>

          </nav>

          <ThemeSwitcher />
        </div>

      </header>

      {/* HERO */}
      <section className="w-full flex flex-col items-center justify-center text-center py-16 px-4">

        <Image
          src="/logo.png"
          alt="EXTRAIT"
          width={320}
          height={320}
          priority
          className="rounded-xl"
        />

        <h2 className="text-5xl md:text-7xl font-bold mt-8">
          Toutes les bandes-annonces
        </h2>

        <span className="text-orange-500 text-5xl md:text-7xl font-bold mt-2">
          Films • Séries • Anime
        </span>

        <p className="max-w-3xl mt-6 text-zinc-400 text-lg">
          Retrouvez les dernières bandes-annonces, nouveautés cinéma,
          séries TV et anime directement depuis TMDB et YouTube.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <Link
            href="/films"
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold text-white"
          >
            🎬 Films
          </Link>

          <Link
            href="/series"
            className="border border-zinc-600 px-6 py-3 rounded-xl"
          >
            📺 Séries
          </Link>

          <Link
            href="/anime"
            className="border border-zinc-600 px-6 py-3 rounded-xl"
          >
            🎌 Anime
          </Link>

        </div>

      </section>

      {/* TENDANCES */}
      <TrendingMovies />

      {/* FOOTER */}
      <footer className="mt-16 border-t border-zinc-800 py-8 text-center text-zinc-500">

        <p>© 2026 EXTRAIT</p>

        <p className="mt-2 text-sm">
          Bandes-annonces Films • Séries • Anime
        </p>

      </footer>

    </main>
  );
}