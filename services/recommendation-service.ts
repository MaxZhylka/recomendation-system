import { Movie } from "@/shared/interfaces/tmdb-interfaces";

export async function getAlsRecommendations(access_token: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/recommendations/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${access_token}`
    },
  });
  return response.json();
}


export async function getBaselineRecommendations(access_token: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/recommendations/baseline`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${access_token}`
    },
  });
  return response.json();
}

export async function getNewMovies() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/recommendations/new`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.json();
}

export async function getMovieById(id: string): Promise<Movie> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/recommendations/movie?tmdb_id=${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.json();
}

export async function getMovieTrailer(id: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/recommendations/movie/${id}/trailer`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "force-cache", 
    });

    if (!response.ok) {
      console.warn(`[API] Трейлер для фильма ${id} не найден или бэкенд ответил ошибкой`);
      return { youtube_key: null };
    }

    return await response.json();
    
  } catch (error) {
    console.error(`[API] Ошибка при запросе трейлера для ${id}:`, error);
    return { youtube_key: null }; 
  }
}