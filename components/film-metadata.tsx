// components/movie-metadata.tsx
import {
  Calendar,
  ClockAlert,
  DollarSign,
  Flag,
  Globe,
} from "lucide-react";
import { Movie } from "@/shared/interfaces/tmdb-interfaces";
import MetadataItem from "./metadata-item";



export default function FilmMetadata({ movie }: { readonly movie: Movie }) {
  const formatCurrency = (amount: number) => {
    if (!amount) return "Unknown";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6 w-full">
      <MetadataItem
        Icon={ClockAlert}
        label="Runtime"
        value={`${movie.runtime} min`}
      />
      <MetadataItem
        Icon={Calendar}
        label="Release Date"
        value={movie.release_date}
      />
      <MetadataItem
        Icon={Flag}
        label="Origin Country"
        value={Array.isArray(movie.origin_country) ? movie.origin_country.join(", ") : movie.origin_country}
      />
      <MetadataItem
        Icon={Globe}
        label="Language"
        value={movie.spoken_languages?.map((lang) => lang.name).join(", ")}
      />
      <MetadataItem
        Icon={DollarSign}
        label="Budget"
        value={formatCurrency(movie.budget)}
      />
      <MetadataItem
        Icon={DollarSign}
        label="Revenue"
        value={formatCurrency(movie.revenue)}
      />
    </div>
  );
}