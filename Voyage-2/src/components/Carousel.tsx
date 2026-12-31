import { useState } from "react";

// 1. Your slide data
const SLIDES = [
  {
    title: "Slide 1",
    text: "This is the text content for the first slide.",
  },
  {
    title: "Slide 2",
    text: "Here is the text for the second slide.",
  },
  {
    title: "Slide 3",
    text: "And finally, the text content for the third slide.",
  },
];

function Carousel() {
  // 2. Track which slide is currently showing (starts at index 0)
  const [activeIndex, setActiveIndex] = useState(0);

  // 3. Go to the previous slide (wraps around to the last slide if at index 0)
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  // 4. Go to the next slide (wraps around to index 0 if at the last slide)
  const handleNext = () => {
    setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="container py-4">
      <div id="carouselStacked" className="carousel slide">
        
        {/* 5. Top bar with title and Prev/Next buttons */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Top Controls</h5>
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-secondary btn-sm rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "32px", height: "32px" }}
              type="button"
              onClick={handlePrev}
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 12L6 8l4-4" />
              </svg>
            </button>
            <button
              className="btn btn-outline-secondary btn-sm rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "32px", height: "32px" }}
              type="button"
              onClick={handleNext}
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 12l4-4-4-4" />
              </svg>
            </button>
          </div>
        </div>

        {/* 6. Slide container */}
        <div className="carousel-inner rounded-4 border bg-light">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.title}
              className={`carousel-item ${index === activeIndex ? "active" : ""}`}
            >
              <div className="p-5 text-center">
                <h4>{slide.title}</h4>
                <p className="mb-0 text-muted">{slide.text}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Carousel;
