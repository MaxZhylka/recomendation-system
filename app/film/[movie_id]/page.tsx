// app/movie/[movie_id]/page.tsx

import TrailerPlayer from "@/components/shared/trailer-player";
import FilmInfo from "@/components/widgets/film-info";
import UserReviewSection from "@/components/widgets/user-review-section";
import { getMovieById } from "@/services/recommendation-service";
import type { Movie } from "@/shared/interfaces/tmdb-interfaces";

export default async function FilmPage({
	params,
}: {
	readonly params: Promise<{ movie_id: string }>;
}) {
	const result = await params;
	const movie: Movie = await getMovieById(result.movie_id);

	return (
		<main className="flex flex-col items-center justify-center pt-10 px-4">
			<FilmInfo movie={movie} />
			<TrailerPlayer movie_id={result.movie_id} />
			<UserReviewSection movieTitle={movie.title} tmdbId={result.movie_id} />
		</main>
	);
}
