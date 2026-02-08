import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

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
  { id: "11", src: "/images/gallery-11.jpg", alt: "Always with you", title: "My Cutie Pie" },
  { id: "12", src: "/images/gallery-12.jpg", alt: "Always mine..", title: "Always mine.." }
];

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length);
    }
  };

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  };

  return (
    <div className="w-full">
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GALLERY_IMAGES.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer group"
            onClick={() => setSelectedIndex(index)}
          >
            <div className="relative overflow-hidden rounded-lg shadow-lg mb-3">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 text-lg font-semibold transition-opacity text-center px-4">
                  {image.title}
                </span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-foreground font-semibold text-sm">{image.title}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute -top-10 right-0 text-white hover:text-pink-400 transition-colors"
            >
              <X size={32} />
            </button>

            {/* Image */}
            <img
              src={GALLERY_IMAGES[selectedIndex].src}
              alt={GALLERY_IMAGES[selectedIndex].alt}
              className="w-full rounded-lg"
            />

            {/* Title */}
            <div className="text-center mt-4">
              <h3 className="text-white text-xl font-semibold">
                {GALLERY_IMAGES[selectedIndex].title}
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                {selectedIndex + 1} of {GALLERY_IMAGES.length}
              </p>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-pink-400 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-pink-400 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-all"
            >
              <ChevronRight size={24} />
            </button>

            {/* Thumbnail Strip */}
            <div className="flex gap-2 mt-4 justify-center overflow-x-auto pb-2">
              {GALLERY_IMAGES.map((image, index) => (
                <motion.button
                  key={image.id}
                  onClick={() => setSelectedIndex(index)}
                  whileHover={{ scale: 1.1 }}
                  className={`h-16 w-16 rounded overflow-hidden flex-shrink-0 transition-all ${
                    selectedIndex === index
                      ? "ring-2 ring-pink-400"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
