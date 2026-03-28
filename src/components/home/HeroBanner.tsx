import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

// ✅ Import images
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
  image: string; // ✅ added
}

const slides: Slide[] = [
  {
    badge: "Dynamic Universal Marketing",
    headline: "Premium Shoe",
    highlight: "Storage Solutions",
    subtitle:
      "We provide high-quality shoe racks designed for durability and maximum capacity. Perfect for homes, stores, and showrooms.",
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
      "Our premium double decker shoe rack holds up to 30 pairs. Strong build, space-saving design, perfect for bulk storage.",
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
  {
    badge: "Multiple Variants Available",
    headline: "Choose Your",
    highlight: "Rack Capacity",
    subtitle:
      "Available in multiple sizes: 5 rack (30 pairs), 4 rack (24 pairs), 3 rack (18 pairs), 2 rack (12 pairs). Designed for all storage needs.",
    cta: "Explore Models",
    ctaLink: "/products",
    secondaryCta: "Get Details",
    secondaryCtaLoggedIn: "Get Details",
    secondaryLink: "/contact",
    secondaryLinkLoggedIn: "/contact",
    gradient: "from-primary/8 via-background to-secondary/10",
    accent: "from-primary via-accent to-primary",
    image: rack1,
  },
];

const INTERVAL = 6000;

export default function HeroBanner() {
  const { user } = useAuth();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current],
  );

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
  const secondaryText = user ? slide.secondaryCtaLoggedIn : slide.secondaryCta;
  const secondaryHref = user
    ? slide.secondaryLinkLoggedIn
    : slide.secondaryLink;

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${slide.gradient} min-h-[420px] md:min-h-[520px] lg:min-h-[620px]`}
    >
      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20"
      >
        <ChevronRight />
      </button>

      <div className="container flex flex-col lg:flex-row items-center justify-between gap-10 py-20">
        {/* TEXT */}
        <div className="max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <span className="h-3.5 w-3.5 rounded ">{slide.badge}</span>

              <h1 className="text-6xl font-bold mt-6">
                {slide.headline} <br />
                <span className="text-primary">{slide.highlight}</span>
              </h1>

              <p className="mb-8 mt-6 text-muted-foreground">{slide.subtitle}</p>

              <div className="mt-8 flex gap-4 ">
                <Button className="h-12px px-8 text-base hover:scale" asChild>
                  <Link to={slide.ctaLink}>{slide.cta}</Link>
                </Button>
                <Button variant="outline" className="h-12px px-8 text-base hover:scale" asChild>
                  <Link to={secondaryHref}>{secondaryText}</Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IMAGE */}
        <div className="hidden lg:block w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.image}
              src={slide.image}
              alt="rack"
              className="w-full rounded lg:rounded-2xl"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              exit={{ opacity: 0, x: -50 }}
              transition={{
                duration: 0.5,
                y: { repeat: Infinity, duration: 3 },
              }}
            />
          </AnimatePresence>
        </div>
        {/* 🔵 Slide Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-200 z-20">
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
