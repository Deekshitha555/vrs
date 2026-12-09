import { useCallback, useEffect, useRef, useState } from "react";
import { BentoGrid, BentoGridItem } from "./components/ui/bento-grid.jsx";
import { InfiniteMovingCards } from "./components/ui/infinite-moving-cards.jsx";
import { LampEffect } from "./components/ui/lamp-effect.jsx";
import { MovingBorder } from "./components/ui/moving-border.jsx";
import { Spotlight } from "./components/ui/spotlight.jsx";
import { TextGenerateEffect } from "./components/ui/text-generate-effect.jsx";
import {
  eventOccasions,
  faqs,
  footerServices,
  quickLinks,
  regions,
  socialLinks,
  solutionCards,
} from "./content.js";
import { apiUrl } from "./api.js";
import { RoutedPage } from "./pages.jsx";

const fallbackImage =
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85";

const serviceImages = {
  "laptop-rental":
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
  "led-screen-rental":
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",
  "av-rental":
    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
  "led-tv-rental":
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=85",
  "projector-rental":
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",
  "server-rental":
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
  "sound-rental":
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",
  "stage-rental":
    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
  "truss-rigging-rental":
    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
  "light-rental":
    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85",
  "dj-rental":
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
  "macbook-rental":
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
  "printer-rental":
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
};

const slides = [
  {
    eyebrow: "VRS IT Rentals",
    title: "Modular",
    accent: "Stage Rental",
    description:
      "Modular stage platforms designed for safe, stable event performances.",
    image: fallbackImage,
    imageAlt: "Live concert stage with lighting and a crowd",
    category: "Stage rental",
    comparisonLabel: "Stage rental",
    comparisonCaption: "Bring the stage to life.",
  },
  {
    eyebrow: "VRS IT Rentals",
    title: "Build with",
    accent: "Truss & Rigging",
    description:
      "Heavy-duty truss systems for reliable equipment support at events of every size.",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Concert production and staging",
    category: "Truss & rigging rental",
    comparisonLabel: "Truss & rigging",
    comparisonCaption: "Build up the show.",
  },
  {
    eyebrow: "VRS IT Rentals",
    title: "Set the",
    accent: "Light Rental",
    description:
      "Dynamic lighting setups that transform every venue and bring the atmosphere to life.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Colourful lighting at a live music event",
    category: "Light rental",
    comparisonLabel: "Lighting",
    comparisonCaption: "Set the mood with light.",
  },
  {
    eyebrow: "VRS IT Rentals",
    title: "Own the",
    accent: "DJ Rental",
    description:
      "Complete DJ gear for seamless music and entertainment at your next event.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "DJ and event production at a live show",
    category: "DJ rental",
    comparisonLabel: "DJ equipment",
    comparisonCaption: "Ready to mix.",
  },
];

const highlights = [
  { value: "17+", label: "years of experience" },
  { value: "13", label: "rental categories" },
  { value: "4", label: "regions served" },
];

const reviewPlatforms = [
  {
    name: "GoodFirms",
    logo: "https://www.vrstech.com/wp-content/uploads/2026/06/good-firms-logo-2.webp",
    href: "https://www.goodfirms.co/company/vrs-technologies-llc",
  },
  {
    name: "Cloudtango",
    logo: "https://www.vrstech.com/wp-content/uploads/2026/06/cloud-tango-3.webp",
    href: "https://www.cloudtango.net/providers/4060/vrs-technologies-llc",
  },
  {
    name: "Trustpilot",
    logo: "https://www.vrstech.com/wp-content/uploads/2026/06/trustpilot-logo-revised.webp",
    href: "https://www.trustpilot.com/review/vrstech.com",
  },
];

const clientReviews = [
  {
    name: "shanilkumar p.m",
    quote:
      "Excellent laptop and service , much appreciated VRS TECHNOLOGY , highly recommended",
  },
  {
    name: "Wilbur Smith",
    quote:
      "Good quality service, and speedy responses on WhatsApp which made life so easy as it was a last minute request.",
  },
  {
    name: "Hashir Mohamed",
    quote:
      "Thank you, Uday, for the prompt delivery and swift technical support. Your quick assistance made our work much smoother and more efficient. Really appreciate your support!",
  },
  {
    name: "BJIBJOU",
    quote:
      "Very efficient and professional service, it’s the second time I’m renting a MacBook.",
  },
];

const countries = [
  { code: "AE", name: "United Arab Emirates", detail: "UAE" },
  { code: "SA", name: "Saudi Arabia", detail: "KSA" },
  { code: "QA", name: "Qatar", detail: "Qatar" },
  { code: "IN", name: "India", detail: "India" },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function ThemeIcon({ mode }) {
  if (mode === "light") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    );
  }

  if (mode === "dark") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </svg>
  );
}

function RegionFlag({ code }) {
  return (
    <svg className="region-flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      {code === "AE" && (
        <>
          <rect width="30" height="20" fill="#fff" />
          <rect width="30" height="6.67" fill="#00843d" />
          <rect y="13.33" width="30" height="6.67" fill="#111" />
          <rect width="7" height="20" fill="#ef3340" />
        </>
      )}
      {code === "SA" && (
        <>
          <rect width="30" height="20" fill="#006c35" />
          <text x="15" y="8.5" fill="#fff" fontSize="3.1" textAnchor="middle" direction="rtl">
            لا إله إلا الله
          </text>
          <text x="15" y="11.5" fill="#fff" fontSize="2.8" textAnchor="middle" direction="rtl">
            محمد رسول الله
          </text>
          <path d="M7 15h17c-1.6 1.6-3.1 1.8-4.9.4M8 16.8l1.5-1.8" fill="none" stroke="#fff" strokeWidth=".8" />
        </>
      )}
      {code === "QA" && (
        <>
          <rect width="30" height="20" fill="#8a1538" />
          <path d="M0 0h9l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2H0z" fill="#fff" />
        </>
      )}
      {code === "IN" && (
        <>
          <rect width="30" height="6.67" fill="#ff9933" />
          <rect y="6.67" width="30" height="6.66" fill="#fff" />
          <rect y="13.33" width="30" height="6.67" fill="#138808" />
          <circle cx="15" cy="10" r="2.1" fill="none" stroke="#000080" strokeWidth=".55" />
          <path d="M15 7.8v4.4m-2.2-2.2h4.4m-3.75-1.55 3.1 3.1m0-3.1-3.1 3.1" stroke="#000080" strokeWidth=".35" />
        </>
      )}
    </svg>
  );
}

const themeModes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

function RegionPicker({ selectedRegion, onSelect }) {
  const [open, setOpen] = useState(false);
  const pickerRef = useRef(null);
  const selected = regions.find((region) => region.id === selectedRegion) || regions[0];

  useEffect(() => {
    if (!open) return undefined;

    function closeOutside(event) {
      if (!pickerRef.current?.contains(event.target)) setOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="region-picker" ref={pickerRef}>
      <button
        className="region-trigger"
        type="button"
        aria-expanded={open}
        aria-controls="region-options"
        onClick={() => setOpen((value) => !value)}
      >
        <RegionFlag code={selected.flagCode} />
        <span>{selected.label}</span>
        <span className="region-chevron" aria-hidden="true">{open ? "⌃" : "⌄"}</span>
      </button>
      <div className="region-options" id="region-options" role="menu" hidden={!open}>
        {regions.map((region) => (
          <button
            type="button"
            role="menuitem"
            key={region.id}
            onClick={() => {
              onSelect(region.id);
              setOpen(false);
              window.location.hash = `market/${region.id}`;
            }}
          >
            <RegionFlag code={region.flagCode} />
            <span>{region.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Header({ themeMode, setThemeMode, selectedRegion, setSelectedRegion }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="utility-message">Technology that works as hard as you do.</span>
          <div className="utility-right">
            <RegionPicker selectedRegion={selectedRegion} onSelect={setSelectedRegion} />
          </div>
        </div>
      </div>
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="VRS Technologies home">
          <img className="brand-logo brand-logo-light" src="/vrs-logo-dark.png" alt="VRS Technologies" />
          <img className="brand-logo brand-logo-dark" src="/vrs-logo-light.png" alt="VRS Technologies" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#about" onClick={closeMenu}>
            About us
          </a>
          <a href="#services" onClick={closeMenu}>
            IT &amp; AV rentals
          </a>
          <a href="#occasions" onClick={closeMenu}>
            Events
          </a>
          <a href="#page/contact" onClick={closeMenu}>
            Contact us
          </a>
          <a href="#page/blog" onClick={closeMenu}>
            Blog
          </a>
          <div className="theme-control" role="group" aria-label="Color theme">
            {themeModes.map(({ value, label }) => (
              <button
                type="button"
                key={value}
                aria-label={`${label} theme`}
                aria-pressed={themeMode === value}
                title={`${label} theme`}
                onClick={() => setThemeMode(value)}
              >
                <ThemeIcon mode={value} />
              </button>
            ))}
          </div>
          <MovingBorder
            className="nav-cta"
            href="#services"
            onClick={closeMenu}
          >
            Explore rentals <ArrowIcon diagonal />
          </MovingBorder>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const slide = slides[activeSlide];

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!autoPlayEnabled || prefersReducedMotion) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearTimeout(timeout);
  }, [activeSlide, autoPlayEnabled, prefersReducedMotion]);

  function changeSlide(direction) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  }

  function selectSlide(index) {
    setActiveSlide(index);
  }

  return (
    <section className="hero" id="home">
      <div className="hero-grid-pattern" />
      <Spotlight className="hero-spotlight" fill="#f27b2c" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-dot" />
            {slide.eyebrow}
          </div>
          <div className="hero-availability"><span /> Available for rental</div>
          <div className="hero-counter">
            <span>0{activeSlide + 1}</span>
            <span className="counter-line" />
            <span>0{slides.length}</span>
          </div>
          <h1 aria-label={`${slide.title} ${slide.accent}`}>
            <TextGenerateEffect
              key={`${slide.category}-title`}
              words={slide.title}
              className="hero-title-main"
            />
            <br />
            <TextGenerateEffect
              key={`${slide.category}-accent`}
              words={slide.accent}
              className="hero-title-accent"
            />
          </h1>
          <p className="hero-description">{slide.description}</p>
          <div className="hero-actions">
            <a className="button button-orange" href="#services">
              Explore equipment <ArrowIcon />
            </a>
            <a className="button button-outline" href="#about">
              Why VRS?
            </a>
          </div>
          <div className="hero-controls" role="group" aria-label="Hero slide controls">
            <button
              type="button"
              onClick={() => changeSlide(-1)}
              aria-label="Previous slide"
            >
              <span aria-hidden="true">←</span>
            </button>
            <div className="slide-dots">
              {slides.map((item, index) => (
                <button
                  type="button"
                  key={item.category}
                  className={activeSlide === index ? "slide-dot active" : "slide-dot"}
                  onClick={() => selectSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => changeSlide(1)}
              aria-label="Next slide"
            >
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="hero-autoplay-toggle"
              onClick={() => setAutoPlayEnabled((enabled) => !enabled)}
              aria-label={
                prefersReducedMotion
                  ? "Automatic slide changes are disabled by your reduced motion preference"
                  : `${autoPlayEnabled ? "Pause" : "Resume"} automatic slide changes`
              }
              aria-pressed={autoPlayEnabled && !prefersReducedMotion}
              disabled={prefersReducedMotion}
            >
              <span aria-hidden="true">{autoPlayEnabled ? "Ⅱ" : "▶"}</span>
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <img
            key={`${slide.category}-${slide.image}`}
            className="hero-feature-image"
            src={slide.image}
            alt={slide.imageAlt}
          />
          <span className="hero-feature-label">{slide.comparisonLabel}</span>
          <div className="hero-image-caption">
            <span>ILLUSTRATIVE SETUP</span>
            <strong>{slide.comparisonCaption}</strong>
          </div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>Rental plans made for real life</span>
        <div className="hero-bottom-line" />
        <span>Scroll to discover <span aria-hidden="true">↓</span></span>
      </div>
    </section>
  );
}

function IntroStrip() {
  return (
    <section className="intro-strip" aria-label="Our experience">
      <div className="container intro-inner">
        <p>Empowering businesses with IT expertise over <strong>17+ years</strong></p>
        <div className="intro-stats">
          {highlights.map((item) => (
            <div className="intro-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ name }) {
  const iconPaths = {
    laptop: "M5 5h14v10H5zM3 18h18M9 15l-1 3m7-3 1 3",
    screen: "M3 4h18v13H3zM8 21h8m-4-4v4",
    audio: "M4 10v4h4l5 4V6l-5 4H4zm13-1a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12",
    tv: "M3 5h18v13H3zM8 21h8m-4-3v3",
    projector: "M3 9h14v8H3zM17 11l4-2v8l-4-2M7 17v3m6-3v3",
    server: "M5 4h14v5H5zm0 7h14v5H5zm0 7h14v2H5zm3-12h.01M8 13h.01",
    stage: "M3 8h18v4H3zm2 4v8m14-8v8M3 20h18M7 4h10",
    default: "M4 5h16v14H4zM8 9h8m-8 4h5",
  };
  const key = name.toLowerCase();
  const icon = key.includes("laptop") || key.includes("macbook")
    ? "laptop"
    : key.includes("screen")
      ? "screen"
      : key.includes("sound") || key.includes("audio") || key.includes("dj")
        ? "audio"
        : key.includes("tv") || key.includes("display")
          ? "tv"
          : key.includes("projector")
            ? "projector"
            : key.includes("server")
              ? "server"
              : key.includes("stage") || key.includes("truss") || key.includes("light")
                ? "stage"
                : "default";

  return (
    <svg className="service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={iconPaths[icon]} />
    </svg>
  );
}

function Services() {
  const [services, setServices] = useState([]);
  const [status, setStatus] = useState("loading");
  const [carouselPaused, setCarouselPaused] = useState(false);
  const servicesTrackRef = useRef(null);

  function updateCardTilt(event) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
  }

  function resetCardTilt(event) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  const moveServices = useCallback((direction) => {
    const track = servicesTrackRef.current;
    const firstCard = track?.querySelector(".service-card");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - step / 2;
    const nextLeft = direction > 0 && atEnd
      ? 0
      : direction < 0 && track.scrollLeft <= step / 2
        ? track.scrollWidth
        : track.scrollLeft + direction * step;

    track.scrollTo({
      left: nextLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    if (status !== "ready" || carouselPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => moveServices(1), 3000);
    return () => window.clearInterval(timer);
  }, [status, carouselPaused, services.length, moveServices]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await fetch(apiUrl("/api/services"), { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Services request failed (${response.status})`);
        }
        const result = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error("The services response was not in the expected format.");
        }
        setServices(result.data);
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Could not load rental services:", error);
          setStatus("error");
        }
      }
    }

    loadServices();
    return () => controller.abort();
  }, []);

  return (
    <section className="section services-section motion-reveal" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Explore our rentals</div>
            <h2>Everything you need.<br /><span>Nothing you don’t.</span></h2>
          </div>
          <div className="section-heading-aside">
            <p>From a single laptop to a complete event setup, find dependable equipment for the way you work and celebrate.</p>
            <a className="text-link" href="#occasions">Find your fit <ArrowIcon /></a>
          </div>
        </div>
        {status === "loading" && (
          <div className="services-message" role="status">Loading rental services…</div>
        )}
        {status === "error" && (
          <div className="services-message error-message" role="alert">
            We couldn’t load the rental list. Please try again in a moment.
          </div>
        )}
        {status === "ready" && (
          <div
            className="services-carousel"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            onFocusCapture={() => setCarouselPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false);
            }}
          >
            <div
              className="bento-grid service-grid"
              ref={servicesTrackRef}
              role="region"
              aria-label="Rental services"
              tabIndex={0}
            >
              {services.map((service, index) => (
                <BentoGridItem
                  as="a"
                  className="service-card card-reveal"
                  href={`#page/service/${service.slug}`}
                  key={service.slug}
                  style={{ "--card-reveal-delay": `${(index % 4) * 90}ms` }}
                  onPointerMove={updateCardTilt}
                  onPointerLeave={resetCardTilt}
                >
                  <img
                    className="service-card-image"
                    src={serviceImages[service.slug] || fallbackImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="service-icon-wrap"><ServiceIcon name={service.name} /></span>
                  <strong>{service.name}</strong>
                  <span className="service-description">{service.description}</span>
                  <span className="service-link">Explore <ArrowIcon diagonal /></span>
                </BentoGridItem>
              ))}
            </div>
            <div className="services-carousel-controls" role="group" aria-label="Rental service controls">
              <button type="button" onClick={() => moveServices(-1)} aria-label="Previous rental services">
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" onClick={() => moveServices(1)} aria-label="Next rental services">
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-inner">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85"
            alt="A team working together at a live presentation"
            loading="lazy"
          />
          <div className="about-image-note">
            <span className="note-icon">V</span>
            <span><strong>Good gear.</strong><br />Great people behind it.</span>
          </div>
          <div className="about-stamp"><strong>17+</strong><span>years of<br />excellence</span></div>
        </div>
        <div className="about-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A little about us</div>
          <h2>Technology should<br />move you <span>forward.</span></h2>
          <p>
            We bring together the right equipment, practical expertise, and
            dependable support—so your team can focus on the moment, not the
            setup.
          </p>
          <p>
            From business essentials to full-scale event production, VRS makes
            high-quality technology easier to access and simpler to manage.
          </p>
          <a className="button button-dark" href="#why-vrs">
            The VRS difference <ArrowIcon />
          </a>
          <div className="about-footnote">
            <span>UAE</span><i /> <span>KSA</span><i /> <span>Qatar</span><i /> <span>India</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CountriesSection() {
  const [revealedCountry, setRevealedCountry] = useState("");

  return (
    <section className="section countries-section motion-reveal" aria-labelledby="countries-heading">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Across the region</div>
            <h2 id="countries-heading">One team.<br /><span>Four countries.</span></h2>
          </div>
          <div className="section-heading-aside">
            <p>VRS Technologies supports projects across the UAE, Saudi Arabia, Qatar and India.</p>
            <span className="country-hint">Drag a card or tap to reveal our name.</span>
          </div>
        </div>
        <div className="country-grid">
          {countries.map((country, index) => {
            const isRevealed = revealedCountry === country.code;
            return (
              <button
                className={`country-card card-reveal${isRevealed ? " is-revealed" : ""}`}
                type="button"
                key={country.code}
                style={{ "--card-reveal-delay": `${index * 90}ms` }}
                draggable="true"
                aria-pressed={isRevealed}
                aria-label={`${country.name}. Drag or tap to reveal VRS Technologies.`}
                onClick={() => setRevealedCountry(isRevealed ? "" : country.code)}
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = "copy";
                  event.dataTransfer.setData("text/plain", `VRS Technologies — ${country.name}`);
                  setRevealedCountry(country.code);
                }}
                onDragEnd={() => setRevealedCountry("")}
              >
                <span className="country-card-top">
                  <RegionFlag code={country.code} />
                  <span>{country.detail}</span>
                </span>
                <strong>{country.name}</strong>
                <span className="country-card-caption">IT, AV &amp; event technology</span>
                <span className="country-reveal" aria-hidden="true">VRS Technologies</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Occasions() {
  return (
    <section className="section occasions-section" id="occasions">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> One partner, every occasion</div>
            <h2>Built around the<br /><span>way you show up.</span></h2>
          </div>
          <p className="section-lead">One call gets you the equipment and people to make it all come together.</p>
        </div>
        <div className="occasion-grid">
          {eventOccasions.map((occasion, index) => (
            <article
              className="occasion-card card-reveal"
              key={occasion.title}
              style={{ "--card-reveal-delay": `${(index % 4) * 90}ms` }}
            >
              <img src={occasion.image} alt="" loading="lazy" />
              <div className="occasion-overlay" />
              <span className="occasion-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="occasion-caption">
                <span>{occasion.detail}</span>
                <h3>{occasion.title}</h3>
              </div>
              <a href="#services" aria-label={`Explore rentals for ${occasion.title}`}>
                <ArrowIcon diagonal />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="section solutions-section motion-reveal" id="solutions">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Equipment, ready for the brief</div>
            <h2>One request.<br /><span>Many ways to make it work.</span></h2>
          </div>
          <div className="section-heading-aside">
            <p>Explore a few of the ways equipment can support a meeting, a workplace or a live audience.</p>
            <a className="text-link" href="#services">All rental categories <ArrowIcon /></a>
          </div>
        </div>
        <div className="solutions-grid">
          {solutionCards.map((item, index) => (
            <a
              className="solution-card card-reveal"
              href={`#page/service/${item.service}`}
              key={item.title}
              style={{ "--card-reveal-delay": `${(index % 4) * 90}ms` }}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="solution-number">0{index + 1}</span>
              <div className="solution-caption">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <span className="text-link">Explore category <ArrowIcon diagonal /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const steps = [
    ["01", "Share the brief", "Tell us about the equipment, location and dates."],
    ["02", "Shape the setup", "Review options, quantities and any support needed."],
    ["03", "Confirm the plan", "Agree delivery, handover and the rental timeline."],
    ["04", "Get to work", "Focus on the project while the equipment does its job."],
  ];

  return (
    <section className="workflow-section" id="how-it-works">
      <div className="container">
        <div className="workflow-heading">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> A straightforward process</div>
          <h2>From first question<br />to <span>ready to go.</span></h2>
        </div>
        <div className="workflow-grid">
          {steps.map(([number, title, detail]) => (
            <article className="workflow-step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  ["01", "Fast delivery & setup", "The right equipment arrives ready for your schedule."],
  ["02", "Flexible rental terms", "Choose a rental period that makes sense for your project."],
  ["03", "On-site technical support", "Real people are on hand when you need an extra pair of hands."],
  ["04", "Extensive rental inventory", "Find business technology and event essentials in one place."],
];

function WhyVrs() {
  return (
    <section className="why-section" id="why-vrs">
      <div className="container why-inner">
        <div className="why-intro">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> The VRS difference</div>
          <h2>Good equipment<br />is just the <span>start.</span></h2>
          <p>We make the whole rental experience feel easy—from choosing the right kit to getting it back safely.</p>
          <a href="#services" className="button button-orange">See what we do <ArrowIcon /></a>
        </div>
        <div className="reason-list">
          {reasons.map(([number, title, description]) => (
            <article className="reason-item" key={number}>
              <span className="reason-number">{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <ArrowIcon diagonal />
            </article>
          ))}
        </div>
      </div>
      <div className="why-decoration" aria-hidden="true">VRS</div>
    </section>
  );
}

function PartnerSection() {
  function renderPlatforms(isDuplicate = false) {
    return (
      <div
        className="partner-logo-group"
        aria-hidden={isDuplicate ? "true" : undefined}
      >
        {reviewPlatforms.map((platform) => (
          <a
            className="partner-logo-card"
            href={platform.href}
            key={platform.name}
            target="_blank"
            rel="noreferrer"
            tabIndex={isDuplicate ? -1 : undefined}
          >
            <img src={platform.logo} alt={isDuplicate ? "" : platform.name} loading="lazy" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <section className="partner-section" aria-labelledby="partner-heading">
      <div className="container">
        <div className="partner-heading">
          <div className="eyebrow"><span className="eyebrow-dot" /> Independent review platforms</div>
          <h2 id="partner-heading">Good work gets <span>noticed.</span></h2>
          <p>Explore what clients are saying about VRS on trusted review platforms.</p>
        </div>
        <div className="partner-marquee">
          <div className="partner-marquee-track">
            {renderPlatforms()}
            {renderPlatforms(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonials-section motion-reveal" aria-labelledby="testimonials-heading">
      <LampEffect className="testimonials-lamp">
        <div className="container">
          <div className="testimonials-heading">
            <div className="eyebrow"><span className="eyebrow-dot" /> Notes from our clients</div>
            <h2 id="testimonials-heading">Good people. <span>Good word.</span></h2>
            <p>Recent Google reviews featured on the official VRS Technologies website.</p>
          </div>
        </div>
      </LampEffect>
      <div className="container">
        <InfiniteMovingCards
          className="testimonial-moving-cards"
          duration={46}
          label="Client testimonials"
        >
          {clientReviews.map((review) => (
            <figure
              className="testimonial-card"
              key={review.name}
            >
              <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <span key={index} aria-hidden="true">★</span>
                ))}
              </div>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <span className="testimonial-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
                <span><strong>{review.name}</strong><small>Google review</small></span>
              </figcaption>
            </figure>
          ))}
        </InfiniteMovingCards>
        <a className="text-link testimonials-source" href="https://www.vrstech.com/" target="_blank" rel="noreferrer">
          See the official VRS website <ArrowIcon diagonal />
        </a>
      </div>
    </section>
  );
}

function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container faq-layout">
        <div className="faq-intro">
          <div className="eyebrow"><span className="eyebrow-dot" /> A few helpful answers</div>
          <h2 id="faq-heading">Good questions<br /><span>make good plans.</span></h2>
          <p>Need help with a specific setup? Share your details and we’ll point you in the right direction.</p>
          <a className="text-link" href="#page/contact">Ask the team <ArrowIcon /></a>
        </div>
        <div className="faq-list" role="group" aria-label="Frequently asked questions">
          {faqs.map((item, index) => {
            const isOpen = openFaq === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                <h3 className="faq-item-heading">
                  <button
                    className="faq-question"
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SocialUpdates() {
  const channels = [
    {
      label: "Instagram",
      description: "See equipment setups and event moments from the field.",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80",
      href: socialLinks.find((item) => item.label === "Instagram").href,
    },
    {
      label: "YouTube",
      description: "Browse video updates and practical technology walkthroughs.",
      image:
        "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
      href: socialLinks.find((item) => item.label === "YouTube").href,
    },
    {
      label: "LinkedIn",
      description: "Follow company updates and notes for project teams.",
      image:
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80",
      href: socialLinks.find((item) => item.label === "LinkedIn").href,
    },
  ];

  return (
    <section className="section social-updates">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Keep in touch</div>
            <h2>Find us<br /><span>around the web.</span></h2>
          </div>
          <p className="section-lead">Visit our channels for company updates, practical ideas and event inspiration.</p>
        </div>
        <div className="social-update-grid">
          {channels.map((channel, index) => (
            <a
              className="social-update-card card-reveal"
              href={channel.href}
              key={channel.label}
              target="_blank"
              rel="noreferrer"
              style={{ "--card-reveal-delay": `${index * 90}ms` }}
            >
              <img src={channel.image} alt="" loading="lazy" />
              <div className="social-update-copy">
                <span>{channel.label}</span>
                <p>{channel.description}</p>
                <strong>Visit channel <ArrowIcon diagonal /></strong>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogHighlights() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadBlogPosts() {
      try {
        const response = await fetch(apiUrl("/api/blogs"), { signal: controller.signal });
        if (!response.ok) throw new Error(`Blog request failed (${response.status})`);
        const result = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error("The blog response was not in the expected format.");
        }
        setPosts(result.data);
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Could not load homepage blog posts:", error);
          setStatus("error");
        }
      }
    }

    loadBlogPosts();
    return () => controller.abort();
  }, []);

  return (
    <section className="section blog-highlights" id="blog">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Notes from the team</div>
            <h2>Ideas for your<br /><span>next setup.</span></h2>
          </div>
          <a className="text-link" href="#page/blog">View all insights <ArrowIcon /></a>
        </div>
        {status === "loading" && <div className="services-message" role="status">Loading insights…</div>}
        {status === "error" && <div className="services-message error-message" role="alert">We couldn’t load the latest insights.</div>}
        {status === "ready" && posts.length === 0 && <div className="services-message">New insights are coming soon.</div>}
        {status === "ready" && posts.length > 0 && <div className="blog-highlight-grid">
          {posts.slice(0, 3).map((post, index) => (
            <article
              className={`blog-highlight-card blog-highlight-${index + 1} card-reveal`}
              key={post.slug}
              style={{ "--card-reveal-delay": `${index * 90}ms` }}
            >
              <a className="blog-highlight-image" href={`#page/blog/${post.slug}`}>
                <img src={post.image} alt="" loading="lazy" />
              </a>
              <div className="blog-highlight-copy">
                <div className="blog-meta">{post.category}<span />{new Date(post.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</div>
                <h3><a href={`#page/blog/${post.slug}`}>{post.title}</a></h3>
                <p>{post.excerpt}</p>
                <a className="text-link" href={`#page/blog/${post.slug}`}>Read the guide <ArrowIcon /></a>
              </div>
            </article>
          ))}
        </div>}
      </div>
    </section>
  );
}

function ContactCallout() {
  return (
    <section className="contact-callout" id="contact">
      <div className="container contact-callout-inner">
        <div>
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Have a project in mind?</div>
          <h2>Let’s make the<br /><span>equipment part easy.</span></h2>
        </div>
        <a className="button button-orange" href="#page/contact">Talk to the team <ArrowIcon /></a>
      </div>
    </section>
  );
}

function QuickContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="quick-contact">
      <section
        id="quick-contact-panel"
        className="quick-contact-panel"
        role="dialog"
        aria-labelledby="quick-contact-title"
        hidden={!open}
      >
        <div className="quick-contact-heading">
          <div>
            <span>VRS support</span>
            <h2 id="quick-contact-title">How can we help?</h2>
          </div>
          <button type="button" aria-label="Close quick contact" onClick={() => setOpen(false)}>×</button>
        </div>
        <p>Choose a direct way to discuss your equipment request.</p>
        <a href="tel:+971564090907"><span aria-hidden="true">☎</span> Call the team</a>
        <a href="mailto:Leads@vrstech.com"><span aria-hidden="true">✉</span> Email the team</a>
        <a href="#page/contact" onClick={() => setOpen(false)}><span aria-hidden="true">↗</span> Send a project enquiry</a>
      </section>
      <button
        className="quick-contact-trigger"
        type="button"
        aria-expanded={open}
        aria-controls="quick-contact-panel"
        aria-label={open ? "Close quick contact" : "Open quick contact"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 13v-2a8 8 0 0 1 16 0v2m-16-1h3v7H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Zm16 0h-3v7h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Zm-3 7c-.8 1.4-2.2 2-4 2" />
        </svg>
        <span>{open ? "Close" : "Need help?"}</span>
      </button>
    </div>
  );
}

function Footer() {
  const serviceColumns = [
    footerServices.slice(0, 10),
    footerServices.slice(10),
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-columns">
        <section className="footer-column footer-quick-links">
          <h2>Quick links</h2>
          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
          <h3>Follow us</h3>
          <div className="social-links">
            {socialLinks.map((item) => (
              <a href={item.href} key={item.label} aria-label={item.label} target="_blank" rel="noreferrer">
                {item.mark}
              </a>
            ))}
          </div>
        </section>
        <section className="footer-column footer-serve">
          <h2>What we serve</h2>
          <div className="footer-service-columns">
            {serviceColumns.map((column, index) => (
              <ul key={index}>
                {column.map((item) => (
                  <li key={item.slug}>
                    <a href={`#page/service/${item.slug}`}>{item.label} rental</a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
        <section className="footer-column footer-contact">
          <h2>Contact us</h2>
          <address>
            <span aria-hidden="true">⌖</span>
            <p>Dubai, United Arab Emirates<br />Regional project support by request</p>
          </address>
          <a className="footer-contact-link" href="tel:+971564090907"><span aria-hidden="true">☎</span> +971 56 409 0907</a>
          <a className="footer-contact-link" href="mailto:Leads@vrstech.com"><span aria-hidden="true">✉</span> Leads@vrstech.com</a>
          <h3>Our brochures</h3>
          <div className="brochure-links">
            <a href="#page/brochures"><span className="brochure-file" aria-hidden="true">PDF</span><strong>IT &amp; AV rentals overview</strong><ArrowIcon diagonal /></a>
            <a href="#page/brochures"><span className="brochure-file" aria-hidden="true">PDF</span><strong>Technology services overview</strong><ArrowIcon diagonal /></a>
          </div>
        </section>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} VRS Technologies. All rights reserved.</span>
        <span><a href="#page/privacy">Privacy</a><a href="#page/sitemap">Site directory</a></span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

function readPageRoute() {
  const hash = window.location.hash.slice(1);
  return hash.startsWith("page/") || hash.startsWith("market/") ? hash : "";
}

function getPageTitle(route) {
  if (!route) return "VRS Technologies | IT & AV Rentals";

  const [kind, page, slug] = route.split("/");
  if (kind === "market") {
    return `${regions.find((region) => region.id === page)?.label || "Regional rentals"} | VRS Technologies`;
  }
  if (page === "blog" && slug) {
    return `Insights | VRS Technologies`;
  }
  if (page === "service" && slug) {
    const service = footerServices.find((item) => item.slug === slug);
    return `${service ? `${service.label} rental` : "Rental category"} | VRS Technologies`;
  }

  const labels = {
    about: "About",
    contact: "Contact",
    blog: "Insights",
    careers: "Careers",
    privacy: "Privacy",
    sitemap: "Site directory",
    brochures: "Resources",
  };
  return `${labels[page] || "VRS Technologies"} | VRS Technologies`;
}

export default function App() {
  const [route, setRoute] = useState(readPageRoute);
  const [selectedRegion, setSelectedRegion] = useState(() => {
    const hash = window.location.hash.slice(1);
    return hash.startsWith("market/") ? hash.split("/")[1] : regions[0].id;
  });
  const [themeMode, setThemeMode] = useState(() => {
    const storedTheme = window.localStorage.getItem("vrs-theme");
    return themeModes.some(({ value }) => value === storedTheme)
      ? storedTheme
      : "system";
  });

  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    function applyTheme() {
      const theme = themeMode === "system"
        ? systemTheme.matches ? "dark" : "light"
        : themeMode;
      document.documentElement.dataset.theme = theme;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", theme === "dark" ? "#0d1420" : "#ffffff");
    }

    applyTheme();
    window.localStorage.setItem("vrs-theme", themeMode);

    if (themeMode === "system") {
      systemTheme.addEventListener("change", applyTheme);
      return () => systemTheme.removeEventListener("change", applyTheme);
    }
  }, [themeMode]);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    const revealSelector = ".motion-reveal, .card-reveal";
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(revealSelector).forEach((element) => {
        element.classList.add("is-visible");
      });
      return undefined;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches(revealSelector)) observer.observe(node);
            node.querySelectorAll(revealSelector).forEach((element) => observer.observe(element));
          }
        });
      });
    });

    document.querySelectorAll(revealSelector).forEach((element) => observer.observe(element));
    mutationObserver.observe(document.querySelector("main") || document.body, {
      childList: true,
      subtree: true,
    });
    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [route]);

  useEffect(() => {
    function syncRoute() {
      const nextRoute = readPageRoute();
      setRoute(nextRoute);
      if (nextRoute.startsWith("market/")) {
        const regionId = nextRoute.split("/")[1];
        if (regions.some((region) => region.id === regionId)) {
          setSelectedRegion(regionId);
        }
      }

      requestAnimationFrame(() => {
        const targetId = nextRoute ? null : window.location.hash.slice(1);
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView();
        } else {
          window.scrollTo(0, 0);
        }
      });
    }

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  return (
    <>
      <Header
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
      {route ? (
        <main className="routed-main"><RoutedPage route={route} /></main>
      ) : (
        <main>
          <IntroStrip />
          <Hero />
          <Services />
          <Solutions />
          <About />
          <CountriesSection />
          <Occasions />
          <Workflow />
          <WhyVrs />
          <Testimonials />
          <PartnerSection />
          <FaqSection />
          <SocialUpdates />
          <BlogHighlights />
          <ContactCallout />
        </main>
      )}
      <Footer />
      <QuickContact />
    </>
  );
}
