/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
"use client"
import { useState } from "react";
import { Star } from "lucide-react";
import Image from "next/image";

type StarRatingProps = 
  | {
      editable?: false;
      voteAverage: number;
      vote_count?: number | null;
      rating?: never;
      setRating?: never;
    }
  | {
      editable: true;
      voteAverage?: never;
      vote_count?: never;
      rating: number;
      setRating: (value: number) => void;
    };

export default function StarRating(props: StarRatingProps) {
  const { editable, vote_count } = props;
  
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const displayValue = editable 
    ? (hoverRating ?? props.rating) 
    : props.voteAverage;

  const clampedVote = Math.max(0, Math.min(10, displayValue));
  const percentage = (clampedVote / 10) * 100;

  const handleStarClick = (index: number) => {
    if (editable) {
      props.setRating((index + 1) * 2);
    }
  };

  return (
    <div className={`flex items-center justify-between gap-3 transition-colors duration-300 ${editable ? "cursor-pointer" : ""}`}>
      <div className="flex items-center gap-2">
        
        <div className="relative w-max">
          {/* Background Stars (Empty) - Прибрали gap-1, додали px-[2px] */}
          <div className="flex w-max">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={`bg-star-${i}`} 
                // px-[2px] замінює gap і робить хитбокс безперервним
                className="w-7 h-7 px-[2px] text-zinc-300 fill-zinc-200 dark:text-zinc-700 dark:fill-zinc-800 transition-colors duration-300" 
                onMouseEnter={() => editable && setHoverRating((i + 1) * 2)}
                onMouseLeave={() => editable && setHoverRating(null)}
                onClick={() => handleStarClick(i)}
              />
            ))}
          </div>

          {/* Foreground Stars (Filled) - Аналогічно без gap */}
          <div
            className="absolute top-0 left-0 overflow-hidden h-full pointer-events-none transition-all duration-300"
            style={{ width: `${percentage}%` }}
          >
            <div className="flex w-max">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={`fg-star-${i}`} 
                  className="w-7 h-7 px-[2px] text-yellow-500 fill-yellow-500" 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Rating Value */}
        <span className="text-xl font-bold text-yellow-600 dark:text-yellow-500 min-w-[1.5em]">
          {clampedVote.toFixed(1)}
        </span>

        {!editable && vote_count !== undefined && (
          <span className="text-sm md:text-xl text-zinc-500 dark:text-zinc-400 font-medium">
            <span className="opacity-50">/ 10</span> 
            {vote_count !== null && (
              <span className="ml-2 text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-tighter">
                | {vote_count} голосів
              </span>
            )}
          </span>
        )}
      </div>
  
      {!editable && (
        <div className="opacity-80 hover:opacity-100 transition-opacity hidden sm:block">
          <Image src="/images/tmdb_logo.png" alt="tmdb_logo" width={70} height={30} className="dark:brightness-110" />
        </div>
      )}
    </div>
  );
}