import Image from "next/image";
export default function ImageComposition({
	backdrop_path,
	poster_path,
	title,
}: Readonly<{
	backdrop_path: string | null;
	poster_path: string;
	title: string;
}>) {
	return (
		<div className="relative w-3/5 h-[80vh]">
			{backdrop_path && (
				<Image
					src={`https://image.tmdb.org/t/p/w1280${backdrop_path}`}
					alt={title}
					fill
					className="rounded-lg absolute blur-[0.5px] z-1 shadow-lg"
				/>
			)}
			<div className="w-full h-full absolute opacity-50 bg-black z-2"></div>
			<Image
				src={`https://image.tmdb.org/t/p/w500${poster_path}`}
				alt={title}
				width={400}
				height={600}
				className="rounded-lg absolute left-15 top-30 z-50 shadow-[0_0_15px_3px_rgba(255,255,255,0.6),0_0_50px_20px_rgba(55,55,55,0.8)] ring-1 ring-white/10"
			/>
		</div>
	);
}
