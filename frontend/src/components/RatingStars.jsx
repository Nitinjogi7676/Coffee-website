import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 5, reviews }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-accent text-accent' : 'text-gray-300'}`}
        />
      ))}
      {reviews && <span className="text-sm ml-2 text-text-secondary">({reviews} reviews)</span>}
    </div>
  );
};

export default RatingStars;
