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

  // Обработка клика по звезде
  const handleStarClick = (index: number) => {
    if (editable) {
      // Преобразуем индекс 0-4 в шкалу 0-10 (каждая звезда = 2 балла)
      props.setRating((index + 1) * 2);
    }
  };

  return (
    <div className={`flex items-center justify-between gap-3 ${editable ? "cursor-pointer" : ""}`}>
      <div className="flex items-center gap-2">
        
        <div className="relative w-max">
          {/* Фоновые (пустые) звезды */}
          <div className="flex gap-1 w-max">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={`bg-star-${i}`} 
                className="w-6 h-6 text-zinc-700 fill-zinc-800" 
                onMouseEnter={() => editable && setHoverRating((i + 1) * 2)}
                onMouseLeave={() => editable && setHoverRating(null)}
                onClick={() => handleStarClick(i)}
              />
            ))}
          </div>

          {/* Заполненные звезды (через ширину контейнера) */}
          <div
            className="absolute top-0 left-0 overflow-hidden h-full pointer-events-none"
            style={{ width: `${percentage}%` }}
          >
            <div className="flex gap-1 w-max">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={`fg-star-${i}`} 
                  className="w-6 h-6 text-yellow-500 fill-yellow-500" 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Числовое значение */}
        <span className="text-xl font-bold text-yellow-500 min-w-[1.5em]">
          {clampedVote.toFixed(1)}
        </span>

        {/* Статистика голосов (только в режиме чтения) */}
        {!editable && vote_count !== undefined && (
          <span className="text-xl text-gray-500">
            / 10 | votes: {vote_count}
          </span>
        )}
      </div>
      
      {/* Логотип TMDB (обычно скрываем при редактировании, чтобы не мешать) */}
      {!editable && (
        <Image src="/images/tmdb_logo.png" alt="tmdb_logo" width={70} height={30} />
      )}
    </div>
  );
}