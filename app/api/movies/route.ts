export async function GET() {

  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR&sort_by=popularity.desc`
  );

  const data = await res.json();

  return Response.json(data);
}