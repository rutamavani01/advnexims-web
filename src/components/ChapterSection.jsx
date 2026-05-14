import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, PlayCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

function ChapterSection({ chapterName, videos, selectedVideoId, onSelectVideo, defaultExpanded = false }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const totalDuration = videos.reduce((acc, video) => {
    // Simple duration parsing assuming "MM:SS" or "M:SS" format for display purposes
    // If duration is complex, this might just be a count
    return acc; // For a real app, you'd parse and sum durations here if needed
  }, 0);

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card mb-4 shadow-sm">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 md:p-5 bg-muted/30 hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex flex-col items-start text-left">
          <h4 className="text-lg font-semibold text-foreground">{chapterName}</h4>
          <span className="text-sm text-muted-foreground mt-1">
            {videos.length} {videos.length === 1 ? 'video' : 'videos'}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="p-2 rounded-full bg-background shadow-sm border border-border shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col divide-y divide-border">
              {videos.map((video, index) => {
                const isSelected = selectedVideoId === video.id;
                
                return (
                  <button
                    key={video.id}
                    onClick={() => onSelectVideo(video)}
                    className={cn(
                      "flex items-start gap-4 p-4 transition-all duration-200 text-left group",
                      isSelected 
                        ? "bg-primary/5 border-l-4 border-l-primary" 
                        : "hover:bg-[hsl(var(--chapter-hover))] border-l-4 border-l-transparent"
                    )}
                  >
                    <div className={cn(
                      "mt-0.5 shrink-0 transition-colors duration-200",
                      isSelected ? "text-primary" : "text-muted-foreground group-hover:text-primary/70"
                    )}>
                      <PlayCircle className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-sm font-medium leading-snug mb-1 transition-colors duration-200",
                        isSelected ? "text-primary" : "text-foreground group-hover:text-primary/90"
                      )}>
                        {index + 1}. {video.title}
                      </p>
                      {video.duration && (
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="w-3 h-3 mr-1" />
                          {video.duration}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ChapterSection;