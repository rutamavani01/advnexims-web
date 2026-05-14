import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Video, AlertCircle } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import VideoPlayer from './VideoPlayer.jsx';
import ChapterSection from './ChapterSection.jsx';
import { Skeleton } from '@/components/ui/skeleton';

function VideoLearningSection() {
  const [videos, setVideos] = useState([]);
  const [groupedVideos, setGroupedVideos] = useState({});
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setIsLoading(true);
        const records = await pb.collection('CourseVideos').getFullList({
          sort: 'order,created',
          $autoCancel: false
        });
        
        setVideos(records);
        
        // Group by chapter
        const grouped = records.reduce((acc, video) => {
          const chapter = video.chapter || 'General';
          if (!acc[chapter]) {
            acc[chapter] = [];
          }
          acc[chapter].push(video);
          return acc;
        }, {});
        
        setGroupedVideos(grouped);
        
        // Select first video by default if available
        if (records.length > 0) {
          setSelectedVideo(records[0]);
        }
      } catch (err) {
        console.error("Failed to fetch course videos:", err);
        setError("Failed to load video tutorials. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="w-full aspect-video rounded-2xl" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full py-12 flex flex-col items-center justify-center text-center bg-muted/50 rounded-2xl border border-border p-8">
        <AlertCircle className="w-12 h-12 text-destructive mb-4" />
        <h3 className="text-xl font-semibold mb-2">Oops! Something went wrong</h3>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="w-full py-16 flex flex-col items-center justify-center text-center bg-card rounded-2xl border border-border shadow-sm p-8">
        <div className="p-4 bg-primary/10 rounded-full mb-4">
          <Video className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-semibold mb-2">No videos available yet</h3>
        <p className="text-muted-foreground max-w-md">
          We are currently updating our course materials. Check back soon for new video tutorials.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Video Player Area */}
        <div className="lg:col-span-2 sticky top-24">
          <motion.div
            key={selectedVideo?.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {selectedVideo && (
              <VideoPlayer
                videoUrl={selectedVideo.videoUrl}
                title={selectedVideo.title}
                description={selectedVideo.description}
                duration={selectedVideo.duration}
              />
            )}
          </motion.div>
        </div>

        {/* Playlist / Chapters Area */}
        <div className="lg:col-span-1 flex flex-col h-full max-h-[800px]">
          <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Video className="w-5 h-5 text-primary" />
              Course Content
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {videos.length} lessons available
            </p>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {Object.entries(groupedVideos).map(([chapterName, chapterVideos], index) => (
              <ChapterSection
                key={chapterName}
                chapterName={chapterName}
                videos={chapterVideos}
                selectedVideoId={selectedVideo?.id}
                onSelectVideo={setSelectedVideo}
                defaultExpanded={index === 0 || chapterVideos.some(v => v.id === selectedVideo?.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoLearningSection;