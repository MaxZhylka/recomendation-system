"use client";

import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { 
  getAlsRecommendations, 
  getBaselineRecommendations, 
  getNewMovies 
} from "@/services/recommendation-service";
import FilmCarousel from "@/components/film-carousel";
import Loader from "@/components/loader";

export default function Home() {
  const { data: session, status } = useSession();

  const { data: baseline, isLoading: isBaselineLoading } = useQuery({
    queryKey: ["recommendations", "baseline", session?.accessToken],
    queryFn: () => getBaselineRecommendations(session?.accessToken ?? ""),
    staleTime: 1000 * 60 * 10,
  });

  const { data: newMovies, isLoading: isNewLoading } = useQuery({
    queryKey: ["recommendations", "new"],
    queryFn: getNewMovies,
    staleTime: 1000 * 60 * 10,
  });

  const { data: als, isLoading: isAlsLoading } = useQuery({
    queryKey: ["recommendations", "als", session?.accessToken],
    queryFn: () => getAlsRecommendations(session?.accessToken ?? ""),
    enabled: !!session?.accessToken, 
    staleTime: 1000 * 60 * 2,
  });

  const isInitialLoading = status === "loading" || isBaselineLoading || isNewLoading || isAlsLoading;

if (isInitialLoading) {
    return (
      <div className="flex min-h-200 w-full items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-12 pt-15">
      {als?.movies && als.method === "als_collaborative" && !isInitialLoading && (
        <FilmCarousel movies={als.movies} headerText="Personal Recommendations" />
      )}

      {baseline?.movies && !isInitialLoading && (
        <FilmCarousel movies={baseline.movies} headerText="The most popular movies" />
      )}

      {newMovies?.movies && !isInitialLoading && (
        <FilmCarousel movies={newMovies.movies} headerText="New Movies" />
      )}
    </div>
  );
}