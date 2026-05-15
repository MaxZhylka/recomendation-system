import type { Movie } from "@/shared/interfaces/tmdb-interfaces";
import ImageComposition from "./image-compostition";
import FilmTextData from "./film-text-data";


export default function FilmInfo({ movie }: { readonly movie: Movie }) {
	return (
		<div className="flex flex-row w-screen h-[85%] gap-4 items-center justify-center">
		<ImageComposition
			backdrop_path={movie.backdrop_path}
			poster_path={movie.poster_path}
			title={movie.title}
		/>
		<FilmTextData movie={movie} />
		</div>
	);
}
