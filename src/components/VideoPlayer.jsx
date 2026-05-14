import React from 'react';
import { Clock, Film } from 'lucide-react';

function VideoPlayer({ videoUrl, title, description, duration }) {
  // Helper to convert standard YouTube URLs to embed URLs
  const getEmbedUrl = (url) => {
    if (!url) return '';
    
    let embedUrl = url;
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1].split('&')[0];
      embedUrl = `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1].split('?')[0];
      embedUrl = `https://www.youtube.com/embed/${videoId}`;
    }
    return embedUrl;
  };

  const isYouTube = videoUrl?.includes('youtube.com') || videoUrl?.includes('youtu.be');
  const embedUrl = getEmbedUrl(videoUrl);

  const handleContextMenu = (e) => {
    e.preventDefault();
    return false;
  };

  return (
    <div className="flex flex-col w-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm">
      <div 
        className="relative w-full aspect-video bg-[hsl(var(--video-player-bg))]"
        onContextMenu={handleContextMenu}
      >
        {isYouTube ? (
          <iframe
            src={embedUrl}
            title={title}
            className="absolute top-0 left-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            src={videoUrl}
            title={title}
            className="absolute top-0 left-0 w-full h-full object-contain"
            controls
            controlsList="nodownload"
            onContextMenu={handleContextMenu}
          />
        )}
      </div>
      
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-primary/10 rounded-lg shrink-0 mt-0.5">
              <Film className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-foreground">{title}</h3>
            </div>
          </div>
          {duration && (
            <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full shrink-0">
              <Clock className="w-4 h-4" />
              <span>{duration}</span>
            </div>
          )}
        </div>
        
        {description && (
          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default VideoPlayer;