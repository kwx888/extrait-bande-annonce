import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const id = searchParams.get("id");
  const type = searchParams.get("type");

  if (!id || !type) {
    return Response.json(
      { error: "Paramètres manquants" },
      { status: 400 }
    );
  }

  const url =
    `https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR`;

  const response = await fetch(url);

  const data = await response.json();

  return Response.json(data);
}