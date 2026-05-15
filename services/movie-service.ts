import type { Movie } from "@/shared/interfaces/tmdb-interfaces";

export interface MovieCreatePayload {
  title: string;
  genres: string;
  tmdb_id: number;
}

export interface MovieResponse {
  id: number;
  title: string;
  genre: string;
  tmdb_id: number;
}
export interface PaginatedMovies {
  total: number;
  page: number;
  limit: number;
  movies: Movie[];
}

export const postMovie = async (data: MovieCreatePayload, token: string): Promise<Response> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/movies/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to save rating');
    }
    return response.json();
  }

  export const getWatchedMovies = async (
  page: number, 
  limit: number, 
  token: string
): Promise<PaginatedMovies> => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/movies/watched?page=${page}&limit=${limit}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch watched movies');
  }
  return response.json();
};