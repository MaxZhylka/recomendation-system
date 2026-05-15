export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface Collection {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
}

export interface Movie {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: Collection | null;
  budget: number;

  genres: Genre[];

  homepage: string;
  id: number;
  imdb_id: string | null;

  origin_country: string[];
  original_language: string;
  original_title: string;

  overview: string;

  popularity: number;
  poster_path: string;

  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];

  release_date: string;
  revenue: number;
  runtime: number;

  softcore: boolean;

  spoken_languages: SpokenLanguage[];

  status: string;
  tagline: string;

  title: string;
  video: boolean;

  vote_average: number;
  vote_count: number;
}

export type RecommendationMethod = "als_collaborative";

export interface MovieRecommendationResponse {
  method: RecommendationMethod;
  ratings_count: number;
  movies: Movie[];
}

export type TMDBImageSize = 
  | 'w92' | 'w154' | 'w185' | 'w200' | 'w342' | 'w500' | 'w780' | 'original' // Для постеров
  | 'w300' | 'w780' | 'w1280' // Для Backdrop
  | 'w45' | 'w185' | 'h632'   // Для профилей (актеры)
  | 'w92' | 'w154' | 'w185' | 'w300' | 'w500'; // Для логотипов