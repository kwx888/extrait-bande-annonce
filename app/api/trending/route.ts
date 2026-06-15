export async function GET() {
  const url =
    `https://api.themoviedb.org/3/trending/movie/week?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR`;

  const response = await fetch(url);

  const data = await response.json();

  return Response.json(data);
}