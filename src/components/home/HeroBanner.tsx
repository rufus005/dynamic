import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

// Images
import rack1 from "@/assets/rack.png";
import rack3 from "@/assets/rack3.png";

interface Slide {
  badge: string;
  headline: string;
  highlight: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  secondaryCta: string;
  secondaryCtaLoggedIn: string;
  secondaryLink: string;
  secondaryLinkLoggedIn: string;
  gradient: string;
  accent: string;
  image: string;
}

const slides: Slide[] = [
  {
    badge: "Dynamic Universal Marketing",
    headline: "Premium Shoe",
    highlight: "Storage Solutions",
    subtitle:
      "We provide high-quality shoe racks designed for durability and maximum capacity.",
    cta: "View Products",
    ctaLink: "/products",
    secondaryCta: "Contact Us",
    secondaryCtaLoggedIn: "Contact Us",
    secondaryLink: "/contact",
    secondaryLinkLoggedIn: "/contact",
    gradient: "from-primary/10 via-background to-accent/5",
    accent: "from-primary to-accent",
    image: rack1,
  },
  {
    badge: "Best Selling Models",
    headline: "Double Decker",
    highlight: "30 Pair Capacity",
    subtitle:
      "Our premium double decker shoe rack holds up to 30 pairs.",
    cta: "View Product",
    ctaLink: "/products",
    secondaryCta: "Enquire Now",
    secondaryCtaLoggedIn: "Enquire Now",
    secondaryLink: "/contact",
    secondaryLinkLoggedIn: "/contact",
    gradient: "from-accent/10 via-background to-primary/5",
    accent: "from-accent to-primary",
    image: rack3,
  },
];

const INTERVAL = 6000;

export default function HeroBanner() {
  const { user } = useAuth();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, INTERVAL);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[current];

  const secondaryText = user
    ? slide.secondaryCtaLoggedIn
    : slide.secondaryCta;

  const secondaryHref = user
    ? slide.secondaryLinkLoggedIn
    : slide.secondaryLink;

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${slide.gradient} min-h-[420px] md:min-h-[520px] lg:min-h-[620px]`}
    >
      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20"
      >
        <ChevronRight />
      </button>

      {/* MAIN */}
      <div className="container flex flex-row items-center justify-between gap-4 sm:gap-8 lg:gap-10 py-12 sm:py-16 lg:py-20">

        {/* TEXT */}
        <div className="w-1/2 max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Badge */}
              <span className="text-[10px] sm:text-xs text-muted-foreground tracking-wide uppercase">
                {slide.badge}
              </span>

              {/* Heading */}
              <h1 className="mt-2 leading-tight font-bold">
                <span className="block text-xl sm:text-3xl md:text-4xl lg:text-6xl text-white">
                  {slide.headline}
                </span>

                <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-primary">
                  {slide.highlight}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-2 sm:mt-4 text-[11px] sm:text-sm md:text-base text-muted-foreground leading-snug max-w-[95%]">
                {slide.subtitle}
              </p>

              {/* Buttons */}
              <div className="mt-3 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-4">
                <Button
                  className="h-9 sm:h-12 px-3 sm:px-6 text-[11px] sm:text-base w-full sm:w-auto"
                  asChild
                >
                  <Link to={slide.ctaLink}>{slide.cta}</Link>
                </Button>

                <Button
                  variant="outline"
                  className="h-9 sm:h-12 px-3 sm:px-6 text-[11px] sm:text-base w-full sm:w-auto"
                  asChild
                >
                  <Link to={secondaryHref}>{secondaryText}</Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IMAGE */}
        <div className="w-1/2 flex justify-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.image}
              src={slide.image}
              alt="rack"
              className="w-full max-w-[140px] sm:max-w-xs md:max-w-sm lg:max-w-md rounded-lg lg:rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            />
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-200">
          <motion.div
            key={current}
            className="h-full bg-blue-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: INTERVAL / 1000, ease: "linear" }}
          />
        </div>
      </div>
    </section>
  );
}