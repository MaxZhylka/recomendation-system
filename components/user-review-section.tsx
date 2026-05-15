'use client';

import { useState, useEffect } from 'react';
import { Star, Send, X, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import StarRating from './star-rating';
import { getUserRating, postRating, type RatingCreate } from '@/services/rating-service';
import { useSession } from 'next-auth/react';

interface UserReviewSectionProps {
  readonly movieTitle: string;
  readonly tmdbId: string;
}

export default function UserReviewSection({ movieTitle, tmdbId }: UserReviewSectionProps) {
  const queryClient = useQueryClient();
  const  { data: session }  = useSession();
  const [isEditing, setIsEditing] = useState(false);
  
  const [userRating, setUserRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");

  const { data, isLoading } = useQuery({
    queryKey: ['userRating', tmdbId],
    queryFn: () => getUserRating(tmdbId, session?.accessToken ?? ""),
    select: (rawData) => ({
    rating: rawData.rating ? rawData.rating * 2 : 0, 
    comment: rawData.comment ?? "",
  }),
    enabled: !!tmdbId,
  });

  useEffect(() => {
    if (data) {
      setUserRating((data.rating ?? 0));
      setComment(data.comment ?? "");
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: (newRating: RatingCreate) => postRating(newRating, session?.accessToken ?? ""),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watched-movies-infinite'] });
      queryClient.invalidateQueries({ queryKey: ['recommendations'] });
      queryClient.invalidateQueries({ queryKey: ['userRating', tmdbId] });
      setIsEditing(false);
    },
    onError: (error) => {
      console.error("Ошибка при сохранении:", error);
    }
  });

  const handlePublish = () => {
    if (userRating === 0) return;

    mutation.mutate({
      movie_id: Number(tmdbId),
      rating: userRating / 2,
      comment: comment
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
    <div className="mt-8 w-full max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 backdrop-blur-md">
        
        {!isEditing ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold">
                M
              </div>
              <div>
                <h4 className="text-white font-medium">Ваш отзыв</h4>
                <p className="text-zinc-400 text-sm">
                  {data?.rating 
                    ? `Вы оценили этот фильм на ${data.rating}` 
                    : 'Вы еще не оставили оценку'}
                </p>
                {data?.comment && (
                  <p className="text-zinc-500 text-xs italic mt-1 line-clamp-1">
                    "{data.comment}"
                  </p>
                )}
              </div>
            </div>
            
            <button 
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition-all border border-zinc-700"
            >
              {data?.rating ? 'Изменить' : 'Оценить фильм'}
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center justify-between">
              <h4 className="text-white font-semibold flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                Ваша оценка для {movieTitle}
              </h4>
              <button 
                type="button" 
                onClick={() => setIsEditing(false)} 
                className="text-zinc-500 hover:text-white"
                disabled={mutation.isPending}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-2">
              <StarRating 
                rating={userRating} 
                editable={true} 
                setRating={setUserRating} 
              />
              <p className="text-xs text-zinc-500 mt-2">Нажмите на звезды, чтобы выбрать балл</p>
            </div>

            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Напишите пару слов о фильме..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              rows={3}
              disabled={mutation.isPending}
            />

            <div className="flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-zinc-400 hover:text-white transition-colors"
                disabled={mutation.isPending}
              >
                Отмена
              </button>
              <button 
                type="button"
                onClick={handlePublish}
                disabled={mutation.isPending || userRating === 0}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-lg flex items-center gap-2 font-medium shadow-lg shadow-blue-900/20"
              >
                {mutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {data?.rating ? 'Обновить' : 'Опубликовать'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}