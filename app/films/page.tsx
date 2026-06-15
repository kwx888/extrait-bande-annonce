import BackHome from "../components/BackHome";
import MediaGrid from "../components/MediaGrid";

export default function FilmsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-black dark:text-white p-6">

      <BackHome />

      <MediaGrid
        endpoint="/api/movies"
        title="🎬 Films"
        mediaType="movie"
      />

    </main>
  );
}