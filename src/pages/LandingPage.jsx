import { useNavigate } from "react-router-dom";
import { Moon, Sun, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { useTheme } from "@/hooks/useTheme";
import { OCCASIONS } from "@/data/constants";
import { templates } from "@/data/templates";
import TemplateGrid from "@/components/TemplateGrid";

const floatingElements = [
  { svg: "crescent", x: "8%", y: "18%", size: 40, delay: 0, duration: 6 },
  { svg: "star", x: "88%", y: "12%", size: 28, delay: 1.5, duration: 5 },
  { svg: "star", x: "92%", y: "45%", size: 20, delay: 3, duration: 7 },
  { svg: "crescent", x: "5%", y: "55%", size: 30, delay: 2, duration: 5.5 },
  { svg: "star", x: "15%", y: "85%", size: 22, delay: 0.8, duration: 6.5 },
  { svg: "star", x: "82%", y: "80%", size: 18, delay: 4, duration: 5 },
];

const FloatingElement = ({ svg, x, y, size, delay, duration }) => (
  <motion.div
    className="absolute pointer-events-none text-primary/10"
    style={{ left: x, top: y }}
    animate={{
      y: [0, -15, 0],
      rotate: svg === "crescent" ? [0, 10, 0] : [0, 180, 360],
      opacity: [0.08, 0.18, 0.08],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    {svg === "crescent" ? (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="currentColor">
        <path d="M60 5C33.5 5 12 26.5 12 53s21.5 48 48 48c8.5 0 16.5-2.2 23.4-6.1C74.8 88.3 68 78 68 66c0-18.8 12.7-34.6 30-39.4C91.8 13.8 77.2 5 60 5z" />
      </svg>
    ) : (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="currentColor">
        <path d="M50 0C52 38 62 48 100 50 62 52 52 62 50 100 48 62 38 52 0 50 38 48 48 38 50 0z" />
      </svg>
    )}
  </motion.div>
);

const LandingPage = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-screen flex flex-col overflow-hidden relative">
      {/* Floating Islamic decorative elements */}
      {floatingElements.map((el, i) => (
        <FloatingElement key={i} {...el} />
      ))}

      {/* Subtle radial glow behind hero */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <nav className="h-14 bg-card/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6 shrink-0 relative z-10">
        <BlurFade duration={0.3} delay={0}>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-primary/15 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 100 100" className="text-primary" fill="currentColor">
                <path d="M60 5C33.5 5 12 26.5 12 53s21.5 48 48 48c8.5 0 16.5-2.2 23.4-6.1C74.8 88.3 68 78 68 66c0-18.8 12.7-34.6 30-39.4C91.8 13.8 77.2 5 60 5z" />
              </svg>
            </div>
            <span className="text-sm font-bold tracking-tight">
              Islamic Card Designer
            </span>
          </div>
        </BlurFade>

        <BlurFade duration={0.3} delay={0.1}>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <ShimmerButton
              onClick={() => navigate("/editor")}
              shimmerColor="hsl(45, 90%, 70%)"
              shimmerSize="0.05em"
              background="hsl(45, 90%, 50%)"
              borderRadius="8px"
              className="h-9 px-4"
            >
              <span className="text-sm font-medium text-primary-foreground flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Start Designing
              </span>
            </ShimmerButton>
          </div>
        </BlurFade>
      </nav>

      {/* Hero Section */}
      <div className="px-6 pt-10 pb-6 text-center shrink-0 relative z-10">
        <BlurFade duration={0.5} delay={0.15} direction="up">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles className="h-3 w-3 text-primary" />
            <span className="text-xs font-medium text-primary">
              Free Islamic Card Maker
            </span>
          </div>
        </BlurFade>

        <BlurFade duration={0.5} delay={0.25} direction="up">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 leading-tight">
            Create Beautiful{" "}
            <span className="bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent animate-shimmer-text bg-[length:200%_100%]">
              Islamic Greeting Cards
            </span>
          </h1>
        </BlurFade>

        <BlurFade duration={0.5} delay={0.35} direction="up">
          <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
            Design stunning cards for Eid ul-Fitr, Eid ul-Adha, Ramadan, and
            other Islamic occasions. Choose a template or start from scratch.
          </p>
        </BlurFade>

        <BlurFade duration={0.5} delay={0.45} direction="up">
          <div className="flex items-center justify-center gap-3 mt-5">
            <ShimmerButton
              onClick={() => navigate("/editor")}
              shimmerColor="hsl(45, 90%, 70%)"
              shimmerSize="0.05em"
              background="hsl(45, 90%, 50%)"
              borderRadius="10px"
              className="h-10 px-6"
            >
              <span className="text-sm font-semibold text-primary-foreground flex items-center gap-2">
                Start Blank Canvas
                <ArrowRight className="h-4 w-4" />
              </span>
            </ShimmerButton>
            <Button
              variant="outline"
              className="h-10 px-5"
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
        <div className="flex items-center justify-center gap-8 pb-5 relative z-10">
          {[
            { num: `${templates.length}+`, label: "Templates" },
            { num: `${OCCASIONS.length}`, label: "Occasions" },
            { num: "20+", label: "Islamic Elements" },
            { num: "3", label: "Languages" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-lg font-bold text-primary">{stat.num}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </BlurFade>

      {/* Occasion Tabs + Grid */}
      <div
        id="templates-section"
        className="flex-1 overflow-hidden flex flex-col px-6 pb-6 relative z-10"
      >
        <Tabs defaultValue="all" className="flex-1 flex flex-col overflow-hidden">
          <BlurFade duration={0.4} delay={0.55} direction="up">
            <TabsList className="shrink-0 w-fit mx-auto mb-4 bg-card/80 backdrop-blur-sm">
              <TabsTrigger value="all">All</TabsTrigger>
              {OCCASIONS.map((o) => (
                <TabsTrigger key={o.id} value={o.id}>
                  {o.emoji} {o.label}
                </TabsTrigger>
              ))}
            </TabsList>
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
