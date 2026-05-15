'use client';

import { useMemo } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { Loader2, Plus } from 'lucide-react';
import { getWatchedMovies } from '@/services/movie-service';
import FilmCard from './film-card';

export default function WatchedMovies() {
  const { data: session } = useSession();
  const limit = 12;

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['watched-movies-infinite', session?.accessToken],
    queryFn: ({ pageParam = 1 }) => 
      getWatchedMovies(pageParam, limit, session?.accessToken ?? ""),
    initialPageParam: 1,
    enabled: !!session?.accessToken,
    getNextPageParam: (lastPage) => {
      const totalPages = Math.ceil(lastPage.total / limit);
      return lastPage.page < totalPages ? lastPage.page + 1 : undefined;
    },
  });

  const allMovies = useMemo(() => {
    return data?.pages.flatMap((page) => page.movies) || [];
  }, [data]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-12 flex items-center justify-center flex-col">
        <h1 className="text-3xl font-bold text-white tracking-tight">Watched Movies</h1>
        <p className="text-zinc-500 text-sm mt-1">Your personal library.</p>
      </div>
      <div className="min-h-100">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-zinc-700 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {allMovies.map((movie) => (
              <FilmCard key={`${movie.id}`} movie={movie} />
            ))}
          </div>
        )}
      </div>
      <div className="mt-10 flex justify-center pb-10">
        {hasNextPage && !isLoading && (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="flex items-center gap-3 px-10 py-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-white font-bold hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-50"
          >
            {isFetchingNextPage ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Plus className="w-5 h-5 text-blue-500" />
            )}
            <span>{isFetchingNextPage ? 'Loading...' : 'Load More'}</span>
          </button>
        )}

        {!hasNextPage && allMovies.length > 0 && (
          <p className="text-zinc-600 text-sm font-medium">No more movies to show</p>
        )}
      </div>
    </div>
  );
}