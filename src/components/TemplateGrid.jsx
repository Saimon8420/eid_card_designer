import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { BorderBeam } from "@/components/ui/border-beam";
import { OCCASIONS, CATEGORIES } from "@/data/constants";

const lightColors = ["#ffffff", "#faf7f0", "#f5f0e8", "#f0f4f8", "#f5f5f0", "#faf8f5", "#f8f4e8", "#faf5e8", "#f0f5f0"];

const TemplateGrid = ({ templates }) => {
  const navigate = useNavigate();

  const getOccasionLabel = (id) =>
    OCCASIONS.find((o) => o.id === id)?.label || id;
  const getCategoryLabel = (id) =>
    CATEGORIES.find((c) => c.id === id)?.label || id;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
      {/* Start Blank card */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        onClick={() => navigate("/editor")}
        className="group border-2 border-dashed border-secondary/30 rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-secondary hover:bg-secondary/5 transition-all min-h-[220px] cursor-pointer"
      >
        <motion.div
          className="h-12 w-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-secondary/15 transition-colors"
          whileHover={{ scale: 1.1, rotate: 90 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Plus className="h-6 w-6 text-muted-foreground group-hover:text-secondary transition-colors" />
        </motion.div>
        <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
          Start Blank
        </span>
      </motion.button>

      {/* Template cards */}
      {templates.map((template, index) => (
        <motion.button
          key={template.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          onClick={() => navigate(`/editor/${template.id}`)}
          className="group parchment-card border border-border rounded-xl overflow-hidden hover:border-secondary/40 hover:shadow-xl hover:shadow-secondary/10 transition-all cursor-pointer text-left relative"
        >
          {/* BorderBeam on featured templates */}
          {template.featured && (
            <BorderBeam
              size={60}
              duration={8}
              colorFrom="hsl(40, 85%, 52%)"
              colorTo="hsl(158, 64%, 28%)"
              borderWidth={2}
            />
          )}

          {/* Color preview */}
          <div
            className="h-36 w-full flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: template.color }}
          >
            {/* Arabesque overlay pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" className="text-white">
                <pattern id={`pat-${template.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20 0L25 7.5L32.5 5L30 12.5L40 15L30 17.5L32.5 25L25 22.5L20 30L15 22.5L7.5 25L10 17.5L0 15L10 12.5L7.5 5L15 7.5z" fill="currentColor" transform="scale(0.5) translate(20,20)" />
                </pattern>
                <rect width="100%" height="100%" fill={`url(#pat-${template.id})`} />
              </svg>
            </div>

            <span
              className="text-2xl font-bold opacity-90 relative z-10 group-hover:scale-105 transition-transform duration-300"
              style={{
                color: lightColors.includes(template.color) ? "#0d3320" : "#c8a84e",
              }}
            >
              {template.name}
            </span>
          </div>

          <div className="p-3">
            <h3 className="text-sm font-semibold mb-1 group-hover:text-secondary transition-colors">
              {template.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
              {template.description}
            </p>
            <div className="flex gap-1.5">
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                {getOccasionLabel(template.occasion)}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-secondary/10 text-secondary font-medium">
                {getCategoryLabel(template.category)}
              </span>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
};

export default TemplateGrid;
