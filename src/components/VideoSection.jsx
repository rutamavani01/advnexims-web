import React from 'react';
import { Play } from 'lucide-react';

function VideoSection() {
  const videos = [
    {
      id: 1,
      title: 'Understanding HS Code basics',
      thumbnail: 'https://images.unsplash.com/photo-1607615896122-6c919f897e55',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 2,
      title: 'Incoterms explained',
      thumbnail: 'https://images.unsplash.com/photo-1681783050350-6833746d717e',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 3,
      title: 'Export-import process overview',
      thumbnail: 'https://images.unsplash.com/flagged/photo-1551135049-83f3419ef05c',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
  ];

  const [activeVideo, setActiveVideo] = React.useState(null);

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Educational videos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Watch our expert-led videos to understand key import-export concepts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div 
              key={video.id} 
              className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer border border-border"
              onClick={() => setActiveVideo(video)}
            >
              <div className="aspect-video relative group">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                  <div className="bg-primary rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                    <Play className="h-8 w-8 text-primary-foreground fill-current" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {activeVideo && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div className="bg-card rounded-2xl overflow-hidden max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="aspect-video">
                <iframe
                  src={activeVideo.videoUrl}
                  title={activeVideo.title}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default VideoSection;