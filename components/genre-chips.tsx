import {
  Swords,
  Smile,
  Heart,
  Rocket,
  Ghost,
  Wand2,
  Clapperboard,
  Compass,
  Search,
  Music,
  Landmark,
  Skull,
  Film,
  type LucideIcon
} from "lucide-react";

// Теперь ключи - это ID жанров из TMDB
export const genreIconMap: Record<number, LucideIcon> = {
  28: Swords,        // Action
  35: Smile,         // Comedy
  10749: Heart,      // Romance
  878: Rocket,       // Science Fiction
  27: Ghost,         // Horror
  14: Wand2,         // Fantasy
  18: Clapperboard,  // Drama
  12: Compass,       // Adventure
  9648: Search,      // Mystery
  10402: Music,      // Music
  36: Landmark,      // History
  53: Skull,         // Thriller
};

// Типизируем пропсы, ожидая и ID, и локализованное имя
interface GenreChipProps {
  readonly genre: {
    readonly id: number;
    readonly name: string;
  };
}

export default function GenreChips({ genre }: GenreChipProps) {
  // Ищем иконку по стабильному ID. Если нет - берем Film
  const Icon = genreIconMap[genre.id] || Film;

  return (
    <div className="inline-flex items-center justify-center px-3 h-8 gap-2 border border-amber-400 bg-amber-400/30 text-amber-500 rounded-full w-max">
      <Icon className="w-4 h-4 shrink-0" />
      {/* А вот рендерим уже локализованное имя ("Бойовик", "Action" и т.д.) */}
      <span className="text-sm font-semibold whitespace-nowrap">{genre.name}</span>
    </div>
  );
}