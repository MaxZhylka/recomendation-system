import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Movie } from "@/shared/interfaces/tmdb-interfaces";

export default function FilmCard({
	movie,
	loadingEffect = true,
}: {
	readonly movie: Movie;
	readonly loadingEffect?: boolean;
}) {
	const [isLoaded, setIsLoaded] = useState(false);
	const router = useRouter();

	return (
		<div className="w-50 relative h-75 rounded-lg overflow-hidden bg-[#1a1a1a]">
			{!isLoaded && loadingEffect && (
				<div className="absolute inset-0 z-10 flex flex-col gap-2 p-2 bg-[#1a1a1a]">
					<div className="w-full h-full bg-[#2a2a2a] rounded-md animate-pulse" />
				</div>
			)}
			<Image
				src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
				alt={movie.title}
				width={200}
				unoptimized
				height={300}
				onClick={() => router.push(`/film/${movie.id}`)}
				onLoad={() => setIsLoaded(true)}
				className="rounded-lg object-cover cursor-pointer"
			/>
		</div>
	);
}
