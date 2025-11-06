import React, { useEffect, useRef, useState } from "react";
import "./Carousel.css";

/*
  Carousel:
  - first slide uses /hero.jpg from public folder
  - full-bleed hero that fits viewport width
  - zoom-out-on-scroll: image starts slightly zoomed (1.08) and scales down to 1.0 as you scroll
*/

export default function Carousel({ slides }) {
  const defaultSlides = [
    {
      id: 1,
      title: "Trusted Medicines",
      subtitle: "Genuine & quick delivery near you",
      bgImage: "/hero.jpg",
    },
    {
      id: 2,
      title: "Doctor Advice",
      subtitle: "Connect with certified doctors for online consult",
      bgImage: "/advice.jpg",
    },
    {
      id: 3,
      title: "Local Pharmacies",
      subtitle: "Find nearby pharmacies on the map",
      bgImage: "/pharmacy.jpg",
    },
  ];

  const slidesToUse = slides && slides.length ? slides : defaultSlides;
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const touchStartX = useRef(null);
  const carouselRef = useRef(null);
  const [zoom, setZoom] = useState(1.08); // start slightly zoomed in

  // autoplay
  useEffect(() => {
    startAuto();
    return stopAuto;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function startAuto() {
    stopAuto();
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slidesToUse.length);
    }, 4500);
  }

  function stopAuto() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function goPrev() {
    stopAuto();
    setIndex((i) => (i - 1 + slidesToUse.length) % slidesToUse.length);
  }

  function goNext() {
    stopAuto();
    setIndex((i) => (i + 1) % slidesToUse.length);
  }

  // touch handlers for swiping
  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
    stopAuto();
  }
  function handleTouchEnd(e) {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    startAuto();
  }

  // Zoom-out on scroll effect: startScale 1.08 -> endScale 1.0
  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (!carouselRef.current) return;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = carouselRef.current.getBoundingClientRect();
          const viewportH =
            window.innerHeight || document.documentElement.clientHeight;

          let progress = 1 - rect.top / viewportH;
          progress = Math.max(0, Math.min(1, progress));

          const startScale = 1.08;
          const endScale = 1.0;
          const newZoom = startScale + (endScale - startScale) * progress;

          setZoom(newZoom);
          ticking = false;
        });
        ticking = true;
      }
    }

    handleScroll(); // initial
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      ref={carouselRef}
      className="mg-carousel full-bleed"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
    >
      <div
        className="mg-carousel-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slidesToUse.map((s, i) => {
          const bgStyle = s.bgImage
            ? {
                backgroundImage: `url(${s.bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {
                background: s.bgGradient || "#eee",
              };

          return (
            <div
              key={s.id}
              className={`mg-carousel-slide ${i === index ? "active" : ""}`}
              role="group"
              aria-label={`${s.title} - ${s.subtitle}`}
            >
              <div
                className="mg-carousel-bg"
                style={{
                  ...bgStyle,
                  transform: i === index ? `scale(${zoom})` : "scale(1)",
                  transition:
                    i === index
                      ? "transform 0.45s ease-out"
                      : "transform 0.6s ease",
                }}
              />

              <div className="mg-carousel-inner">
                <div className="mg-carousel-copy">
                  <h3 className="mg-carousel-title">{s.title}</h3>
                  <p className="mg-carousel-sub">{s.subtitle}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        className="mg-cbtn mg-cprev"
        onClick={goPrev}
        aria-label="Previous slide"
        title="Previous"
      >
        ‹
      </button>
      <button
        className="mg-cbtn mg-cnext"
        onClick={goNext}
        aria-label="Next slide"
        title="Next"
      >
        ›
      </button>

      <div className="mg-carousel-dots" role="tablist" aria-label="Slide dots">
        {slidesToUse.map((_, i) => (
          <button
            key={i}
            className={`mg-dot ${i === index ? "active" : ""}`}
            onClick={() => {
              stopAuto();
              setIndex(i);
            }}
            aria-label={`Go to slide ${i + 1}`}
            aria-selected={i === index}
            role="tab"
          />
        ))}
      </div>
    </section>
  );
}
