
export interface RatingResponse {
  rating: number | null;
  comment: string | null;
  movie_id?: number;
}

export interface RatingCreate {
  movie_id: number;
  rating: number;
  comment?: string;
}

export const getUserRating = async (tmdbId: string, token: string): Promise<RatingResponse> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ratings/by-tmdb/${tmdbId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    if (!response.ok) {
      if (response.status === 404) return { rating: null, comment: null };
      throw new Error('Failed to fetch rating');
    }
    return response.json();
  }

export const postRating = async (data: RatingCreate, token: string): Promise<RatingResponse> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ratings/`, {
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