import { getMovieTrailer } from "@/services/recommendation-service";

export default async function TrailerPlayer({ movie_id }: { readonly movie_id: string }) {

const trailerData = await getMovieTrailer(movie_id); 
return (
  <div className="mt-28 w-[75vw] max-w-4xl mx-auto overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10" id="trailer">
    {trailerData.youtube_key ? (

        <iframe
          className="w-full aspect-video"
          src={`https://www.youtube.com/embed/${trailerData.youtube_key}?autoplay=0`}
          title="Movie Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
    ) : (
      <p className="text-zinc-500">Trailer not found</p>
    )}
  </div>
);
}
