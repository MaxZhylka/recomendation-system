"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Send, Star, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { getUserRating, postRating, type RatingCreate } from "@/services/rating-service";
import StarRating from "../features/star-rating";

interface UserReviewSectionProps {
	readonly movieTitle: string;
	readonly tmdbId: string;
}

export default function UserReviewSection({ movieTitle, tmdbId }: UserReviewSectionProps) {
	const queryClient = useQueryClient();
	const { data: session } = useSession();
	const [isEditing, setIsEditing] = useState(false);
	const [userRating, setUserRating] = useState<number>(0);
	const [comment, setComment] = useState<string>("");

	const { data, isLoading } = useQuery({
		queryKey: ["userRating", tmdbId],
		queryFn: () => getUserRating(tmdbId, session?.accessToken ?? ""),
		select: (rawData) => ({
			rating: rawData.rating ? rawData.rating * 2 : 0,
			comment: rawData.comment ?? "",
		}),
		enabled: !!tmdbId,
	});

	useEffect(() => {
		if (data) {
			setUserRating(data.rating ?? 0);
			setComment(data.comment ?? "");
		}
	}, [data]);

	const mutation = useMutation({
		mutationFn: (newRating: RatingCreate) => postRating(newRating, session?.accessToken ?? ""),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["watched-movies-infinite"] });
			queryClient.invalidateQueries({ queryKey: ["recommendations"] });
			queryClient.invalidateQueries({ queryKey: ["userRating", tmdbId] });
			setIsEditing(false);
		},
		onError: (error) => {
			console.error("Ошибка при сохранении:", error);
		},
	});

	const handlePublish = () => {
		if (userRating === 0) return;
		mutation.mutate({
			movie_id: Number(tmdbId),
			rating: userRating / 2,
			comment: comment,
		});
	};

	if (isLoading) {
		return (
			<div className="mt-8 w-full max-w-4xl mx-auto flex justify-center">
				<Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
			</div>
		);
	}

	return (
		<div className="mt-8 w-full max-w-4xl mx-auto px-4 md:px-0">
			<div className="relative overflow-hidden rounded-2xl bg-white/80 border border-zinc-200 p-6 backdrop-blur-md shadow-sm dark:bg-zinc-900/50 dark:border-zinc-800 dark:shadow-none transition-colors duration-300">
				{!isEditing ? (
					<div className="flex flex-col sm:flex-row items-center justify-between gap-6">
						<div className="flex items-center gap-4">
							<div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
								{session?.user?.username?.charAt(0).toUpperCase() || "U"}
							</div>
							<div>
								<h4 className="text-zinc-900 font-semibold dark:text-white">Ваш відгук</h4>
								<p className="text-zinc-500 text-sm dark:text-zinc-400">
									{data?.rating
										? `Ви оцінили цей фільм на ${data.rating} з 10`
										: "Ви ще не залишили оцінку"}
								</p>
								{data?.comment && (
									<p className="text-zinc-400 text-xs italic mt-1 line-clamp-1 dark:text-zinc-500">
										"{data.comment}"
									</p>
								)}
							</div>
						</div>
						<button
							type="button"
							onClick={() => setIsEditing(true)}
							className="w-full sm:w-auto px-6 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-xl transition-all border border-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-white dark:border-zinc-700 font-medium"
						>
							{data?.rating ? "Змінити" : "Оцінити фільм"}
						</button>
					</div>
				) : (
					<div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
						<div className="flex items-center justify-between">
							<h4 className="text-zinc-900 font-semibold flex items-center gap-2 dark:text-white">
								<Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
								Ваша оцінка для {movieTitle}
							</h4>
							<button
								type="button"
								onClick={() => setIsEditing(false)}
								className="text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white transition-colors"
								disabled={mutation.isPending}
							>
								<X className="w-5 h-5" />
							</button>
						</div>
						<div className="py-2">
							<StarRating rating={userRating} editable={true} setRating={setUserRating} />
							<p className="text-xs text-zinc-500 mt-2">Натисніть на зірки, щоб обрати бал</p>
						</div>
						<textarea
							value={comment}
							onChange={(e) => setComment(e.target.value)}
							placeholder="Напишіть пару слів про фільм..."
							className="w-full bg-white border border-zinc-200 rounded-xl p-4 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all dark:bg-zinc-950 dark:border-zinc-800 dark:text-white dark:placeholder:text-zinc-600"
							rows={3}
							disabled={mutation.isPending}
						/>
						<div className="flex justify-end gap-3">
							<button
								type="button"
								onClick={() => setIsEditing(false)}
								className="px-4 py-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors font-medium"
								disabled={mutation.isPending}
							>
								Скасувати
							</button>
							<button
								type="button"
								onClick={handlePublish}
								disabled={mutation.isPending || userRating === 0}
								className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-200 disabled:text-zinc-400 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600 text-white rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-blue-500/20 dark:shadow-blue-900/20 transition-all"
							>
								{mutation.isPending ? (
									<Loader2 className="w-4 h-4 animate-spin" />
								) : (
									<Send className="w-4 h-4" />
								)}
								{data?.rating ? "Оновити" : "Опублікувати"}
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}