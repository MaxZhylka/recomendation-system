"use client";

import { useState, useId } from "react";
import { Film, Send, X, Loader2, Plus, Hash, Database } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { MovieCreatePayload, postMovie } from "@/services/movie-service";

interface CreateMovieFormProps {
  readonly onOpenChange?: (open: boolean) => void;
}

export default function CreateMovieForm({ onOpenChange }: CreateMovieFormProps) {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  const titleInputId = useId();
  const genresInputId = useId();
  const tmdbInputId = useId();

  const [title, setTitle] = useState("");
  const [genres, setGenres] = useState("");
  const [tmdbId, setTmdbId] = useState("");

  const mutation = useMutation({
    mutationFn: async (newMovie: MovieCreatePayload) => {
      return await postMovie(newMovie, session?.accessToken ?? "");
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['new'] });
      onOpenChange?.(false);
      setTitle("");
      setGenres("");
      setTmdbId("");
    },
    onError: (error: Error) => {
      console.error("Помилка при створенні:", error.message);
    }
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: MovieCreatePayload = {
      title,
      genres,
      tmdb_id: parseInt(tmdbId, 10),
    };
    if (!payload.title || !payload.genres || isNaN(payload.tmdb_id)) return;
    mutation.mutate(payload);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 md:px-0">
      <div className="relative overflow-hidden rounded-2xl bg-white/90 border border-zinc-200 p-8 backdrop-blur-md shadow-xl dark:bg-zinc-900/50 dark:border-zinc-800 dark:shadow-none transition-colors duration-300">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 dark:bg-blue-600/20 dark:border-blue-500/30">
              <Film className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Add New Movie</h3>
              <p className="text-zinc-500 text-sm dark:text-zinc-400">Populate the database with a new entry</p>
            </div>
          </div>
          {onOpenChange && (
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white transition-colors"
              aria-label="Close form"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* TMDB ID Field */}
          <div className="space-y-2">
            <label
              htmlFor={tmdbInputId}
              className="text-sm font-semibold text-zinc-600 ml-1 flex items-center gap-2 dark:text-zinc-400"
            >
              <Database className="w-4 h-4 text-zinc-400 dark:text-zinc-600" /> TMDB ID
            </label>
            <input
              id={tmdbInputId}
              type="number"
              value={tmdbId}
              onChange={(e) => setTmdbId(e.target.value)}
              placeholder="e.g., 27205"
              className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-3 px-4 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all dark:bg-zinc-950/50 dark:border-zinc-800 dark:text-white dark:placeholder:text-zinc-700 dark:focus:ring-blue-500/50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              required
            />
          </div>

          {/* Title Field */}
          <div className="space-y-2">
            <label htmlFor={titleInputId} className="text-sm font-semibold text-zinc-600 ml-1 block dark:text-zinc-400">
              Movie Title
            </label>
            <input
              id={titleInputId}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Inception"
              className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-3 px-4 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all dark:bg-zinc-950/50 dark:border-zinc-800 dark:text-white dark:placeholder:text-zinc-700 dark:focus:ring-blue-500/50"
              required
            />
          </div>

          {/* Genres Field */}
          <div className="space-y-2">
            <label
              htmlFor={genresInputId}
              className="text-sm font-semibold text-zinc-600 ml-1 flex items-center gap-2 dark:text-zinc-400"
            >
              <Hash className="w-4 h-4 text-zinc-400 dark:text-zinc-600" /> Genres
            </label>
            <input
              id={genresInputId}
              type="text"
              value={genres}
              onChange={(e) => setGenres(e.target.value)}
              placeholder="Action|Sci-Fi|Drama"
              className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-3 px-4 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all dark:bg-zinc-950/50 dark:border-zinc-800 dark:text-white dark:placeholder:text-zinc-700 dark:focus:ring-blue-500/50"
              required
            />
            <p className="text-[10px] text-zinc-400 ml-1 uppercase tracking-wider font-bold dark:text-zinc-600">
              Separate genres with the "|" pipe symbol
            </p>
          </div>

          <div className="pt-4 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => onOpenChange?.(false)}
              className="px-6 py-3 text-zinc-500 hover:text-zinc-900 transition-colors font-semibold dark:text-zinc-400 dark:hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={mutation.isPending || !title || !genres || !tmdbId}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-200 disabled:text-zinc-400 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600 text-white rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              {mutation.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Plus className="w-5 h-5" />
              )}
              Create Movie
            </button>
          </div>
        </form>

        {mutation.isError && (
          <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center font-medium dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400 animate-in fade-in slide-in-from-bottom-2">
            Error: {mutation.error.message}
          </div>
        )}
      </div>
    </div>
  );
}