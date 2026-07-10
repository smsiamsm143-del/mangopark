"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

// Real orchard photography only — the old carousel/*.png source images were
// generic ad-template graphics inconsistent with each other and the rest of
// the site. These are the same photos (bagan1 is the same aerial shot as the
// old slide 3, minus the baked-in text) already used on the About page.
const HeroCarousel = () => {
  const slides = [
    { id: 1, image: "/activities/bagan1.png", alt: "১১৭ বিঘা আমের বাগান — আকাশ থেকে" },
    { id: 2, image: "/activities/bagan2.png", alt: "বাগানে পরিচর্যা" },
    { id: 3, image: "/activities/bagan3.png", alt: "গাছের যত্ন" },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    if (!hasMultiple) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [hasMultiple, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full bg-ground">
      <div className="relative mx-auto aspect-[2/1] w-full max-h-[280px] sm:max-h-[360px] md:max-h-[440px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {hasMultiple && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-ink transition-colors hover:bg-white"
          >
            &#8249;
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-ink transition-colors hover:bg-white"
          >
            &#8250;
          </button>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 w-2 rounded-full transition-colors sm:h-2.5 sm:w-2.5 ${
                  index === currentSlide ? "bg-white" : "bg-white/40"
                }`}
              ></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroCarousel;
