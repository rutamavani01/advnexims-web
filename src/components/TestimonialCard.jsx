import React from 'react';
import pb from '@/lib/pocketbaseClient';

function TestimonialCard({ testimonial }) {
  const getPhotoUrl = () => {
    if (testimonial.photo) {
      return pb.files.getUrl(testimonial, testimonial.photo);
    }
    return null;
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 break-inside-avoid mb-6 border border-border">
      <div className="flex items-start space-x-4 mb-4">
        {getPhotoUrl() ? (
          <img 
            src={getPhotoUrl()} 
            alt={testimonial.name}
            className="h-14 w-14 rounded-xl object-cover flex-shrink-0"
          />
        ) : (
          <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-primary font-semibold text-lg">
              {getInitials(testimonial.name)}
            </span>
          </div>
        )}
        <div>
          <p className="font-semibold text-base">{testimonial.name}</p>
          {testimonial.role && (
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          )}
          {testimonial.type && (
            <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded">
              {testimonial.type}
            </span>
          )}
        </div>
      </div>
      <p className="text-sm leading-relaxed italic">
        "{testimonial.testimonial_text}"
      </p>
    </div>
  );
}

export default TestimonialCard;