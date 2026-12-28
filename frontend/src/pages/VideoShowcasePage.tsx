import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Modal } from '../components/Modal';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { VIDEO_ITEMS } from '../data/siteData';
import type { VideoItem } from '../types';

interface VideoShowcasePageProps {
  onBack?: () => void;
  backLabel?: string;
}

export function VideoShowcasePage({ onBack, backLabel }: VideoShowcasePageProps) {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!selectedVideo || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 2;
      });
    }, 200);
    return () => window.clearInterval(timer);
  }, [selectedVideo, isPlaying]);

  const openVideo = (video: VideoItem) => {
    setSelectedVideo(video);
    setProgress(0);
    setIsPlaying(false);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    setIsPlaying(false);
    setProgress(0);
  };

  const togglePlayback = () => {
    if (progress >= 100) setProgress(0);
    setIsPlaying((prev) => !prev);
  };

  const machineryVideos = VIDEO_ITEMS.filter((v) => v.group === 'machinery');
  const processVideos = VIDEO_ITEMS.filter((v) => v.group === 'process');
  const productVideos = VIDEO_ITEMS.filter((v) => v.group === 'product');

  const renderCard = (video: VideoItem, idx: number) => (
    <motion.button
      key={video.id}
      type="button"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay: Math.min(idx * 0.08, 0.24), duration: 0.5 }}
      onClick={() => openVideo(video)}
      className="gold-border-card group text-left rounded-sm overflow-hidden bg-white flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <div className="relative aspect-[16/9] bg-light-blue overflow-hidden">
        <SafeImage
          src={video.poster}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-grad-gold text-navy border-2 border-navy flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
          </span>
        </span>
      </div>
      <div className="px-4 py-2.5 bg-grad-navy-royal text-white flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-gold-light uppercase tracking-wider">
          {video.shortLabel}
        </span>
        <span className="font-mono text-[11px] text-white tabular-nums">{video.duration}</span>
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-headline text-base font-bold text-navy group-hover:text-royal transition-colors leading-snug">
          {video.title}
        </h3>
      </div>
    </motion.button>
  );

  return (
    <div className="bg-surface">
      <PageBanner
        variant="videos"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Demonstrations"
        title="Video Showcase"
        description="Explore machinery operation, manufacturing workflow demonstrations, and formed packaging product overviews."
      />

      {/* Machinery Videos */}
      <section className="py-16 bg-gradient-to-b from-[#e8edfa] via-[#f4f7fd] to-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] block mb-1">
            01 · Equipment
          </span>
          <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-navy mb-7">
            Machinery Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machineryVideos.map(renderCard)}
          </div>
        </div>
      </section>

      {/* Manufacturing Process Videos */}
      <section className="py-16 bg-grad-blue-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] block mb-1">
            02 · Workflow
          </span>
          <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-navy mb-7">
            Manufacturing Process Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processVideos.map(renderCard)}
          </div>
        </div>
      </section>

      {/* Product Videos */}
      <section className="py-16 bg-grad-white-blue">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] block mb-1">
            03 · Finished Goods
          </span>
          <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-navy mb-7">
            Product Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productVideos.map(renderCard)}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      <Modal
        isOpen={Boolean(selectedVideo)}
        onClose={closeVideo}
        title={selectedVideo?.title || ''}
        subtitle={selectedVideo?.categoryLabel}
        maxWidthClass="max-w-3xl"
      >
        {selectedVideo && (
          <div className="bg-surface">
            {selectedVideo.videoUrl ? (
              <div className="bg-black aspect-[16/9] w-full overflow-hidden flex items-center justify-center">
                <video
                  key={selectedVideo.videoUrl}
                  src={encodeURI(selectedVideo.videoUrl)}
                  poster={encodeURI(selectedVideo.poster)}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full max-h-[70vh] object-contain"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            ) : (
              <>
                <div className="bg-light-blue aspect-[16/9] overflow-hidden">
                  <SafeImage
                    src={selectedVideo.poster}
                    alt={selectedVideo.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isPlaying ? 'scale-105' : 'scale-100'
                    }`}
                  />
                </div>

                <div className="bg-grad-navy-royal text-white px-6 py-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlayback}
                      aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                      className="w-10 h-10 rounded-full bg-grad-gold text-navy flex items-center justify-center shrink-0 hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      ) : progress >= 100 ? (
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </button>
                    <div className="flex-1 h-2 bg-primary-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-grad-gold transition-all duration-200 rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs text-gold-light tabular-nums shrink-0">
                      {selectedVideo.duration}
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="bg-grad-navy-royal text-white px-6 py-4 flex flex-col gap-1">
              <p className="font-headline text-sm font-bold text-white">
                {selectedVideo.videoUrl ? 'Original Machine Video' : 'Storyboard Preview Ready'}
              </p>
              <p className="text-[13px] leading-[20px] text-on-primary-container">
                {selectedVideo.summary}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
