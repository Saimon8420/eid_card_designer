import { useNavigate } from "react-router-dom";
import { Moon, Sun, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlurFade } from "@/components/ui/blur-fade";
import { useTheme } from "@/hooks/useTheme";
import { OCCASIONS } from "@/data/constants";
import { templates } from "@/data/templates";
import TemplateGrid from "@/components/TemplateGrid";

/* ── Inline SVG decorations ──────────────────────────────────────────────── */

const MosqueSkyline = ({ className = "" }) => (
  <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className={className} fill="currentColor">
    <path d="M0 80V55h40v-5l10-8 10 8v5h30V40l5-3 5-15 5 15 5 3v15h20V35l15-10 15 10v20h40V30l5-5 15-25 15 25 5 5v25h30V40l8-5 8 5v15h50V35l10-8 10 8v20h30V30l5-3 10-20 10 20 5 3v25h40V40l12-8 12 8v15h20V35l5-5 20-30 20 30 5 5v20h30V40l8-5 8 5v15h40V35l10-8 10 8v20h30V40l5-3 12-18 12 18 5 3v15h50V35l8-5 8 5v20h20V40l5-5 15-25 15 25 5 5v15h40v25H0z" />
  </svg>
);

const HangingLantern = ({ x, delay = 0 }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: 0 }}
    animate={{ rotate: [-2, 2, -2] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg width="24" height="50" viewBox="0 0 30 60" className="text-secondary/30 dark:text-secondary/20">
      <line x1="15" y1="0" x2="15" y2="15" stroke="currentColor" strokeWidth="1" />
      <path d="M10 15h10l2 5H8z" fill="currentColor" opacity="0.6" />
      <path d="M8 20Q7 30 10 40h10Q23 30 22 20z" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="0.5" />
      <ellipse cx="15" cy="30" rx="3" ry="8" fill="currentColor" opacity="0.08" />
      <path d="M10 40h10l-2 5h-6z" fill="currentColor" opacity="0.5" />
      <circle cx="15" cy="47" r="2" fill="currentColor" opacity="0.4" />
    </svg>
  </motion.div>
);

const EightPointStar = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0l2.5 7.5L22 5l-5 7.5L24 12l-7 2.5L22 22l-7.5-5L12 24l-2.5-7L2 22l5-7.5L0 12l7-2.5L2 2l7.5 5z" />
  </svg>
);

const MosqueIcon = () => (
  <svg width="22" height="22" viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 5C42 5 35 15 35 25v5H25v10H15v50h70V40H75V30H65v-5C65 15 58 5 50 5z" opacity="0.9" />
    <path d="M45 60h10v30H45z" opacity="0.3" />
    <circle cx="50" cy="20" r="3" opacity="0.5" />
    <path d="M50 2l2 6h-4z" opacity="0.7" />
    <rect x="18" y="30" width="4" height="60" opacity="0.5" />
    <rect x="78" y="30" width="4" height="60" opacity="0.5" />
    <path d="M17 25l3-10 3 10z" opacity="0.6" />
    <path d="M77 25l3-10 3 10z" opacity="0.6" />
  </svg>
);

const floatingElements = [
  { type: "lantern", x: "6%", delay: 0 },
  { type: "lantern", x: "18%", delay: 1.5 },
  { type: "lantern", x: "82%", delay: 0.8 },
  { type: "lantern", x: "94%", delay: 2.5 },
  { type: "star", x: "12%", y: "25%", size: 16, delay: 0.5, duration: 5 },
  { type: "star", x: "88%", y: "20%", size: 12, delay: 2, duration: 6 },
  { type: "star", x: "75%", y: "60%", size: 10, delay: 3.5, duration: 4 },
  { type: "star", x: "25%", y: "70%", size: 14, delay: 1, duration: 5.5 },
];

const OccasionCarousel = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      ro.disconnect();
    };
  }, [checkScroll]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 200, behavior: "smooth" });
  };

  const allOccasions = [{ id: "all", label: "All", emoji: "✨" }, ...OCCASIONS];

  return (
    <div className="relative flex items-center gap-1.5 mb-4 max-w-full">
      {/* Left arrow */}
      <button
        onClick={() => scroll(-1)}
        className={`shrink-0 h-8 w-8 rounded-full border border-border/50 bg-card/90 backdrop-blur-sm flex items-center justify-center transition-all duration-200 ${
          canScrollLeft
            ? "opacity-100 hover:bg-secondary/15 hover:border-secondary/40 hover:text-secondary cursor-pointer"
            : "opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll left"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* Scrollable tabs */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-x-auto scrollbar-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <TabsList className="inline-flex w-max bg-card/80 backdrop-blur-sm border border-border/50 p-1 gap-1">
          {allOccasions.map((o) => (
            <TabsTrigger
              key={o.id}
              value={o.id}
              className="whitespace-nowrap px-3 py-1.5 text-xs sm:text-sm"
            >
              {o.emoji} {o.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Right arrow */}
      <button
        onClick={() => scroll(1)}
        className={`shrink-0 h-8 w-8 rounded-full border border-border/50 bg-card/90 backdrop-blur-sm flex items-center justify-center transition-all duration-200 ${
          canScrollRight
            ? "opacity-100 hover:bg-secondary/15 hover:border-secondary/40 hover:text-secondary cursor-pointer"
            : "opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll right"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-screen flex flex-col overflow-hidden relative islamic-pattern-bg">
      {/* Floating decorations */}
      {floatingElements.map((el, i) =>
        el.type === "lantern" ? (
          <HangingLantern key={i} x={el.x} delay={el.delay} />
        ) : (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{ left: el.x, top: el.y }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{ duration: el.duration, delay: el.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <EightPointStar size={el.size} className="text-secondary/15 dark:text-secondary/10" />
          </motion.div>
        )
      )}

      {/* Header with emerald gradient + mosque skyline */}
      <nav className="shrink-0 relative z-10">
        <div className="islamic-gradient-header text-white relative overflow-hidden">
          <div className="h-14 flex items-center justify-between px-6 relative z-10">
            <BlurFade duration={0.3} delay={0}>
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                  <MosqueIcon />
                </div>
                <span className="text-sm font-bold tracking-tight text-white/95">
                  Islamic Card Designer
                </span>
              </div>
            </BlurFade>

            <BlurFade duration={0.3} delay={0.1}>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/10"
                  onClick={toggleTheme}
                >
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
                <ShimmerButton
                  onClick={() => navigate("/editor")}
                  shimmerColor="hsl(43, 90%, 70%)"
                  shimmerSize="0.05em"
                  background="hsl(40, 85%, 52%)"
                  borderRadius="8px"
                  className="h-9 px-4"
                >
                  <span className="text-sm font-medium flex items-center gap-1.5" style={{ color: "hsl(30, 25%, 10%)" }}>
                    <Sparkles className="h-3.5 w-3.5" />
                    Start Designing
                  </span>
                </ShimmerButton>
              </div>
            </BlurFade>
          </div>
          <MosqueSkyline className="absolute bottom-0 left-0 right-0 h-[35px] text-white/[0.07]" />
        </div>
        <div className="gold-border-strip" />
      </nav>

      {/* Hero Section */}
      <div className="px-6 pt-8 pb-5 text-center shrink-0 relative z-10">
        <BlurFade duration={0.5} delay={0.15} direction="up">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-3">
            <EightPointStar size={12} className="text-secondary" />
            <span className="text-xs font-medium text-primary">
              Free Islamic Card Maker
            </span>
            <EightPointStar size={12} className="text-secondary" />
          </div>
        </BlurFade>

        <BlurFade duration={0.5} delay={0.25} direction="up">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 leading-tight">
            Create Beautiful{" "}
            <span className="gold-text-gradient animate-shimmer-text bg-[length:200%_100%]">
              Islamic Greeting Cards
            </span>
          </h1>
        </BlurFade>

        <BlurFade duration={0.5} delay={0.35} direction="up">
          <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
            Design stunning cards for Eid, Ramadan, Jumma, and all Islamic occasions
            with arabesque patterns, calligraphy, and rich decorations.
          </p>
        </BlurFade>

        <BlurFade duration={0.5} delay={0.45} direction="up">
          <div className="flex items-center justify-center gap-3 mt-4">
            <ShimmerButton
              onClick={() => navigate("/editor")}
              shimmerColor="hsl(43, 90%, 70%)"
              shimmerSize="0.05em"
              background="hsl(40, 85%, 52%)"
              borderRadius="10px"
              className="h-10 px-6"
            >
              <span className="text-sm font-semibold flex items-center gap-2" style={{ color: "hsl(30, 25%, 10%)" }}>
                Start Blank Canvas
                <ArrowRight className="h-4 w-4" />
              </span>
            </ShimmerButton>
            <Button
              variant="outline"
              className="h-10 px-5 border-primary/30 hover:bg-primary/5"
              onClick={() => {
                document.getElementById("templates-section")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="text-sm">Browse Templates</span>
            </Button>
          </div>
        </BlurFade>
      </div>

      {/* Stats row */}
      <BlurFade duration={0.4} delay={0.5} direction="up">
        <div className="flex items-center justify-center gap-6 pb-4 relative z-10">
          {[
            { num: `${templates.length}+`, label: "Templates" },
            { num: `${OCCASIONS.length}`, label: "Occasions" },
            { num: "100+", label: "Elements" },
            { num: "4", label: "Languages" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-lg font-bold text-secondary">{stat.num}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </BlurFade>

      {/* Ornamental divider */}
      <div className="flex items-center justify-center gap-3 px-6 pb-3">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <EightPointStar size={10} className="text-secondary/40" />
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      </div>

      {/* Occasion Tabs + Grid */}
      <div
        id="templates-section"
        className="flex-1 overflow-hidden flex flex-col px-6 pb-6 relative z-10"
      >
        <Tabs defaultValue="all" className="flex-1 flex flex-col overflow-hidden">
          <BlurFade duration={0.4} delay={0.55} direction="up">
            <OccasionCarousel />
          </BlurFade>

          <TabsContent value="all" className="flex-1 overflow-y-auto mt-0 scrollbar-thin scrollbar-thumb-border">
            <TemplateGrid templates={templates} />
          </TabsContent>

          {OCCASIONS.map((o) => (
            <TabsContent
              key={o.id}
              value={o.id}
              className="flex-1 overflow-y-auto mt-0 scrollbar-thin scrollbar-thumb-border"
            >
              <TemplateGrid
                templates={templates.filter((t) => t.occasion === o.id)}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default LandingPage;
