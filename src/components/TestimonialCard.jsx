import React from 'react';
import Card from './Card';
import { Star } from 'lucide-react';

function TestimonialCard({ testimonial }) {
  return (
    <Card className="text-center p-8">
      <div className="flex justify-center mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={24} fill="#FFC107" stroke="#FFC107" className="mx-0.5" />
        ))}
      </div>
      <p className="text-lg italic mb-4">"{testimonial.quote}"</p>
      <p className="font-semibold text-primary">- {testimonial.author}</p>
      <p className="text-sm text-gray-500">{testimonial.title}</p>
    </Card>
  );
}

export default TestimonialCard;