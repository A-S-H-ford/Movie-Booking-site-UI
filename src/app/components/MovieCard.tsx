import { Star, Clock, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MovieCardProps {
  id: number;
  title: string;
  genre: string;
  duration: string;
  rating: number;
  image: string;
  onClick: () => void;
  showtime: string;
}

export function MovieCard({ title, genre, rating, image, onClick, showtime }: MovieCardProps) {
  // Get the first showtime from the list
  const firstShowtime = showtime.split(',')[0].trim();
  
  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{ backgroundColor: '#D4AF37' }}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-white text-sm font-semibold">{rating}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1 text-black">{title}</h3>
        <div className="flex items-center justify-between text-sm text-gray-900">
          <span className="px-2 py-1 bg-black/20 rounded">{genre}</span>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{firstShowtime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}