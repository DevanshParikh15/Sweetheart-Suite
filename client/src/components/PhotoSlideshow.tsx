import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Maximize2, X } from "lucide-react";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  { id: "1", src: "/images/gallery-1.jpg", alt: "Us Together", title: "My Sleeping Beauty" },
  { id: "2", src: "/images/gallery-2.jpg", alt: "Forever", title: "My Lucky Charm" },
  { id: "3", src: "/images/gallery-3.jpg", alt: "My Love", title: "Us Together" },
  { id: "4", src: "/images/gallery-4.jpg", alt: "Memories", title: "My beautiful wifey" },
  { id: "5", src: "/images/gallery-5.jpg", alt: "Moments", title: "My cutest baby" },
  { id: "6", src: "/images/gallery-6.jpg", alt: "Always", title: "Kissy face" },
  { id: "7", src: "/images/gallery-7.jpg", alt: "Love", title: "My everything" },
  { id: "8", src: "/images/gallery-8.jpg", alt: "Heart", title: "So in love" },
  { id: "9", src: "/images/gallery-9.jpg", alt: "Forever mine", title: "My soulmate" },
  { id: "10", src: "/images/gallery-10.jpg", alt: "Always yours", title: "Forever with you" },
];

export function PhotoSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 4000); // 4 seconds per slide

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="w-full space-y-6">
      {/* Main Slideshow */}
      <div className="relative w-full h-[700px] md:h-[900px] lg:h-[900px] rounded-2xl overflow-hidden shadow-2xl group">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={GALLERY_IMAGES[currentIndex].src}
              alt={GALLERY_IMAGES[currentIndex].alt}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Title and Counter */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              {GALLERY_IMAGES[currentIndex].title}
            </h3>
            <p className="text-sm md:text-base opacity-90">
              {currentIndex + 1} / {GALLERY_IMAGES.length}
            </p>
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm"
        >
          <ChevronRight size={24} />
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={() => setIsFullScreen(true)}
          className="absolute top-4 right-16 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all"
        >
          <Maximize2 size={20} />
        </button>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-pink-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 4, ease: "linear" }}
            key={`progress-${currentIndex}`}
          />
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2 justify-center">
        {GALLERY_IMAGES.map((image, index) => (
          <motion.button
            key={image.id}
            onClick={() => {
              goToSlide(index);
              setIsPlaying(false);
            }}
            whileHover={{ scale: 1.1 }}
            className={`h-16 w-16 md:h-20 md:w-20 rounded-lg overflow-hidden flex-shrink-0 transition-all border-2 ${
              currentIndex === index
                ? "border-primary scale-105"
                : "border-gray-300 opacity-60 hover:opacity-100"
            }`}
          >
            <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
          </motion.button>
        ))}
      </div>

      {/* Controls Info */}
      <div className="text-center text-sm text-muted-foreground">
        <p>Click on thumbnails or use arrow buttons to navigate • Press play/pause to auto-play</p>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
            onClick={() => setIsFullScreen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full h-full flex items-center justify-center group"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsFullScreen(false)}
                className="absolute top-6 right-6 text-white hover:text-pink-400 transition-colors z-50"
              >
                <X size={40} />
              </button>

              {/* Fullscreen Image */}
              <img
                src={GALLERY_IMAGES[currentIndex].src}
                alt={GALLERY_IMAGES[currentIndex].alt}
                className="w-full h-full object-contain"
              />

              {/* Title and Counter */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white bg-gradient-to-t from-black/80 via-transparent to-transparent">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">
                    {GALLERY_IMAGES[currentIndex].title}
                  </h3>
                  <p className="text-lg opacity-90">
                    {currentIndex + 1} / {GALLERY_IMAGES.length}
                  </p>
                </motion.div>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 hover:bg-white/40 text-white p-4 rounded-full backdrop-blur-sm"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 hover:bg-white/40 text-white p-4 rounded-full backdrop-blur-sm"
              >
                <ChevronRight size={32} />
              </button>

              {/* Fullscreen Play/Pause */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute top-6 right-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all"
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
