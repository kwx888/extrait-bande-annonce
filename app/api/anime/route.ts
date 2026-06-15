export async function GET() {
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/tv?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&with_genres=16&without_genres=10762&language=fr-FR`
  );

  const data = await res.json();

  return Response.json(data);
}