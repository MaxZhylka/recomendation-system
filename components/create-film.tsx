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
      console.log("Фильм создан успешно:", data);
      queryClient.invalidateQueries({ queryKey: ['new'] });
      onOpenChange?.(false);
      
      setTitle("");
      setGenres("");
      setTmdbId("");
    },
    onError: (error: Error) => {
      console.error("Ошибка при создании:", error.message);
    }
  });

	const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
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
		<div className="w-full max-w-2xl mx-auto">
			<div className="relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 p-8 backdrop-blur-md">
				<div className="flex items-center justify-between mb-8">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
							<Film className="w-5 h-5 text-blue-400" aria-hidden="true" />
						</div>
						<div>
							<h3 className="text-xl font-bold text-white">Add New Movie</h3>
							<p className="text-zinc-500 text-sm">Populate the database with a new entry</p>
						</div>
					</div>
					{onOpenChange && (
						<button
							type="button"
							onClick={() => onOpenChange(false)}
							className="text-zinc-500 hover:text-white transition-colors"
							aria-label="Close form"
						>
							<X className="w-6 h-6" />
						</button>
					)}
				</div>

				<form onSubmit={handleSubmit} className="space-y-6">
					{/* TMDB ID Field - Numeric focus */}
					<div className="space-y-2">
						<label
							htmlFor={tmdbInputId}
							className="text-sm font-medium text-zinc-400 ml-1 flex items-center gap-2"
						>
							<Database className="w-4 h-4 text-zinc-600" /> TMDB ID
						</label>
						<input
							id={tmdbInputId}
							type="number"
							value={tmdbId}
							onChange={(e) => setTmdbId(e.target.value)}
							placeholder="e.g., 27205"
							className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
							required
						/>
					</div>

					{/* Title Field */}
					<div className="space-y-2">
						<label htmlFor={titleInputId} className="text-sm font-medium text-zinc-400 ml-1 block">
							Movie Title
						</label>
						<input
							id={titleInputId}
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="e.g., Inception"
							className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
							required
						/>
					</div>

					{/* Genres Field */}
					<div className="space-y-2">
						<label
							htmlFor={genresInputId}
							className="text-sm font-medium text-zinc-400 ml-1 flex items-center gap-2"
						>
							<Hash className="w-4 h-4 text-zinc-600" /> Genres
						</label>
						<input
							id={genresInputId}
							type="text"
							value={genres}
							onChange={(e) => setGenres(e.target.value)}
							placeholder="Action|Sci-Fi|Drama"
							aria-describedby="genres-hint"
							className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
							required
						/>
						<p
							id="genres-hint"
							className="text-[10px] text-zinc-600 ml-1 uppercase tracking-wider font-semibold"
						>
							Separate genres with the "|" pipe symbol
						</p>
					</div>

					<div className="pt-4 flex items-center justify-end gap-4">
						<button
							type="button"
							onClick={() => onOpenChange?.(false)}
							className="px-6 py-3 text-zinc-400 hover:text-white transition-colors font-medium"
						>
							Cancel
						</button>

						<button
							type="submit"
							disabled={mutation.isPending || !title || !genres || !tmdbId}
							className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-zinc-800 disabled:to-zinc-800 disabled:text-zinc-600 text-white rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-blue-900/20 transition-all active:scale-95"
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
					<div
						role="alert"
						className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center animate-in fade-in zoom-in-95"
					>
						Error: {mutation.error.message}
					</div>
				)}
			</div>
		</div>
	);
}
