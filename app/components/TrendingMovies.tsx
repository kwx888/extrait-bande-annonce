"use client";

import { useEffect, useState } from "react";

export default function TrendingMovies() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [trailerKey, setTrailerKey] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    async function loadTrending() {
      try {
        const res = await fetch("/api/trending");
        const data = await res.json();

        setMovies(data.results || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadTrending();
  }, []);

  async function openTrailer(id: number) {
    try {
      const res = await fetch(
        `/api/trailer?id=${id}&type=movie`
      );

      const data = await res.json();

      const trailer = data.results?.find(
        (video: any) =>
          video.site === "YouTube" &&
          (video.type === "Trailer" ||
            video.type === "Teaser")
      );

      if (trailer) {
        setTrailerKey(trailer.key);
        setIsOpen(true);
      } else {
        alert("Aucune bande-annonce trouvée.");
      }
    } catch (error) {
      console.error(error);
    }
  }

  if (loading) {
    return (
      <section className="px-4 py-8">
        <h2 className="text-3xl font-bold mb-4">
          🔥 Tendances
        </h2>

        <p>Chargement...</p>
      </section>
    );
  }

  return (
    <>
      <section className="px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">
          🔥 Tendances
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => openTrailer(movie.id)}
              className="
                cursor-pointer
                bg-zinc-100
                dark:bg-zinc-900
                rounded-xl
                overflow-hidden
                hover:scale-105
                transition
              "
            >
              {movie.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full"
                />
              )}

              <div className="p-3">
                <h3 className="font-semibold text-sm">
                  {movie.title}
                </h3>

                <p className="text-xs text-zinc-500 mt-1">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </p>

                <p className="text-orange-500 text-xs mt-2">
                  ▶ Voir la bande-annonce
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {isOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/95
            z-50
            flex
            items-center
            justify-center
            p-4
          "
        >
          <div className="w-full max-w-6xl">
            <div className="flex justify-end mb-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setTrailerKey("");
                }}
                className="
                  bg-red-600
                  hover:bg-red-700
                  px-4
                  py-2
                  rounded-lg
                  text-white
                "
              >
                Fermer ✕
              </button>
            </div>

            <iframe
              className="w-full aspect-video rounded-xl"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title="Trailer"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}