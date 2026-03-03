import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { BorderBeam } from "@/components/ui/border-beam";
import { OCCASIONS, CATEGORIES } from "@/data/constants";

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
        className="group border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-primary hover:bg-accent/50 transition-all min-h-[220px] cursor-pointer"
      >
        <motion.div
          className="h-12 w-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors"
          whileHover={{ scale: 1.1, rotate: 90 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Plus className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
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
          className="group border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer text-left relative"
        >
          {/* BorderBeam on first template (featured) */}
          {index === 0 && (
            <BorderBeam
              size={60}
              duration={8}
              colorFrom="hsl(45, 90%, 50%)"
              colorTo="hsl(160, 50%, 40%)"
              borderWidth={2}
            />
          )}

          {/* Color preview */}
          <div
            className="h-36 w-full flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: template.color }}
          >
            {/* Decorative overlay pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" className="text-white">
                <pattern id={`pat-${template.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20 0C21 15.2 24.8 19 40 20 24.8 21 21 24.8 20 40 19 24.8 15.2 21 0 20 15.2 19 19 15.2 20 0z" fill="currentColor" />
                </pattern>
                <rect width="100%" height="100%" fill={`url(#pat-${template.id})`} />
              </svg>
            </div>

            <span
              className="text-2xl font-bold opacity-90 relative z-10 group-hover:scale-105 transition-transform duration-300"
              style={{
                color:
                  template.color === "#ffffff" ? "#0d3320" : "#d4a843",
              }}
            >
              {template.name}
            </span>
          </div>

          <div className="p-3">
            <h3 className="text-sm font-semibold mb-1 group-hover:text-primary transition-colors">
              {template.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
              {template.description}
            </p>
            <div className="flex gap-1.5">
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                {getOccasionLabel(template.occasion)}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground font-medium">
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
