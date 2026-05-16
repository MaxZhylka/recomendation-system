import type { Movie } from "@/shared/interfaces/tmdb-interfaces";
import GenreChips from "../shared/genre-chips";
import GoToTrailerButton from "../shared/go-to-trailer-button";
import Divider from "../shared/divider";
import FilmMetadata from "./film-metadata";
import StarRating from "./star-rating";

export default function FilmTextData({ movie }: { readonly movie: Movie }) {
	return (
		<div className="relative w-1/3 h-auto flex flex-col gap-4">
			<h1 className="text-5xl font-bold">{movie.title}</h1>
			<p className="text-xl">{movie.original_title}</p>
			<StarRating voteAverage={movie.vote_average} vote_count={movie.vote_count} />
			<p className="text-xl">{movie.tagline}</p>

			<div className="flex flex-wrap gap-4">
				{movie.genres.map((genre) => (
					<GenreChips key={genre.id} genre={{ id: genre.id, name: genre.name }} />
				))}
			</div>

			<p className="text-xl line-clamp-12">{movie.overview}</p>
			<Divider />
			<FilmMetadata movie={movie} />
			<Divider />
			<GoToTrailerButton />
		</div>
	);
}
