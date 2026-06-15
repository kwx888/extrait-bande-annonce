"use client";

import { useEffect, useState } from "react";

type MediaGridProps = {
  endpoint: string;
  title: string;
  mediaType?: "movie" | "tv";
};

export default function MediaGrid({
  endpoint,
  title,
  mediaType = "movie",
}: MediaGridProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [trailerKey, setTrailerKey] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(endpoint);
        const data = await res.json();

        setItems(data.results || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [endpoint]);

  async function openTrailer(id: number) {
    try {
      const res = await fetch(
        `/api/trailer?id=${id}&type=${mediaType}`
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

  return (
    <>
      <section className="p-6">

        <h1 className="text-4xl font-bold mb-8">
          {title}
        </h1>

        {loading ? (
          <p>Chargement...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => openTrailer(item.id)}
                className="
                  bg-zinc-100
                  dark:bg-zinc-900
                  rounded-xl
                  overflow-hidden
                  cursor-pointer
                  hover:scale-105
                  transition
                  duration-300
                "
              >
                {item.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                    alt={item.title || item.name}
                    className="w-full"
                  />
                ) : (
                  <div className="h-[300px] flex items-center justify-center">
                    Pas d'image
                  </div>
                )}

                <div className="p-3">

                  <h2 className="font-bold text-sm">
                    {item.title || item.name}
                  </h2>

                  <p className="text-xs text-zinc-500 mt-1">
                    ⭐ {item.vote_average?.toFixed(1)}
                  </p>

                  <p className="text-orange-500 text-xs mt-2">
                    ▶ Voir la bande-annonce
                  </p>

                </div>
              </div>
            ))}

          </div>
        )}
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