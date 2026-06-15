import BackHome from "../components/BackHome";
import MediaGrid from "../components/MediaGrid";

export default function SeriesPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-black dark:text-white p-6">

      <BackHome />

      <MediaGrid
        endpoint="/api/series"
        title="📺 Séries"
        mediaType="tv"
      />

    </main>
  );
}