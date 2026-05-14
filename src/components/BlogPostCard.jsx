import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import pb from '@/lib/pocketbaseClient';

function BlogPostCard({ post }) {
  const getFeaturedImageUrl = () => {
    if (post.featured_image) {
      return pb.files.getUrl(post, post.featured_image);
    }
    return 'https://images.unsplash.com/photo-1607615896122-6c919f897e55';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <article className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border flex flex-col h-full">
      <Link to={`/blog/${post.slug}`}>
        <div className="aspect-[16/9] overflow-hidden">
          <img 
            src={getFeaturedImageUrl()} 
            alt={post.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center space-x-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formatDate(post.created)}</span>
          </div>
          {post.author && (
            <div className="flex items-center space-x-1">
              <User className="h-3.5 w-3.5" />
              <span>{post.author}</span>
            </div>
          )}
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="text-xl font-semibold mb-3 hover:text-primary transition-colors duration-200">
            {post.title}
          </h3>
        </Link>

        {post.excerpt && (
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto">
          <Button asChild variant="ghost" className="group p-0 h-auto">
            <Link to={`/blog/${post.slug}`} className="flex items-center space-x-2">
              <span className="text-sm font-medium">Read more</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export default BlogPostCard;