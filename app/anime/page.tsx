import Link from "next/link";
import MediaGrid from "../components/MediaGrid";

export default function AnimePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-black dark:text-white p-6">

      <Link
        href="/"
        className="
          inline-block
          mb-6
          bg-orange-500
          hover:bg-orange-600
          text-white
          px-4
          py-2
          rounded-lg
        "
      >
        ← Retour à l'accueil
      </Link>

      <MediaGrid
        endpoint="/api/anime"
        title="🎌 Anime"
        mediaType="tv"
      />

    </main>
  );
}