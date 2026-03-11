// Each builder returns a Fabric.js JSON-compatible object array for canvas.loadFromJSON
// The artboard is always 1080x1080 (square default) and objects are positioned relative to center

// ── Basic Helpers ──────────────────────────────────────────────────────────────

function makeArtboard(fill = "#0d3320") {
  return {
    type: "rect", originX: "center", originY: "center",
    left: 540, top: 540, width: 1080, height: 1080,
    fill, stroke: "rgba(255,255,255,0.12)", strokeWidth: 1,
    selectable: false, evented: false, name: "__artboard",
  };
}

function makeText(text, opts = {}) {
  return {
    type: "i-text", originX: "center", originY: "center",
    left: 540, top: 540, fontFamily: "Playfair Display",
    fontSize: 64, fill: "#d4a843", textAlign: "center",
    ...opts, text,
  };
}

function makeCircle(opts = {}) {
  return {
    type: "circle", originX: "center", originY: "center",
    left: 540, top: 540, radius: 50, fill: "", stroke: "#d4a843", strokeWidth: 2,
    ...opts,
  };
}

function makeRect(opts = {}) {
  return {
    type: "rect", originX: "center", originY: "center",
    left: 540, top: 540, width: 200, height: 200,
    fill: "", stroke: "#d4a843", strokeWidth: 1,
    ...opts,
  };
}

function makeLine(opts = {}) {
  return {
    type: "rect", originX: "center", originY: "center",
    left: 540, top: 540, width: 200, height: 1, fill: "#d4a843",
    ...opts,
  };
}

function makeDiamond(left, top, size = 12, fill = "#d4a843", opacity = 1) {
  return makeRect({ left, top, width: size, height: size, fill, stroke: "", angle: 45, opacity });
}

function makeDot(left, top, r = 3, fill = "#d4a843", opacity = 0.7) {
  return makeCircle({ left, top, radius: r, fill, stroke: "", opacity });
}

function makeStarField(count, color = "#d4a843", area = { x1: 100, x2: 980, y1: 80, y2: 400 }) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    const x = area.x1 + ((i * 137 + 53) % (area.x2 - area.x1));
    const y = area.y1 + ((i * 97 + 31) % (area.y2 - area.y1));
    const r = 1.5 + (i % 4);
    const op = 0.3 + (i % 5) * 0.12;
    stars.push(makeDot(x, y, r, color, op));
  }
  return stars;
}

function makeFrame(inset, stroke = "#d4a843", sw = 1, opacity = 1) {
  const size = 1080 - inset * 2;
  return makeRect({ width: size, height: size, stroke, strokeWidth: sw, opacity, fill: "" });
}

function makeCornerDiamonds(inset, size = 14, color = "#d4a843") {
  const min = inset, max = 1080 - inset;
  return [
    makeDiamond(min, min, size, color), makeDiamond(max, min, size, color),
    makeDiamond(min, max, size, color), makeDiamond(max, max, size, color),
  ];
}

function makeCornerDots(inset, r = 5, color = "#d4a843") {
  const min = inset, max = 1080 - inset;
  return [
    makeDot(min, min, r, color), makeDot(max, min, r, color),
    makeDot(min, max, r, color), makeDot(max, max, r, color),
  ];
}

function makeHorizontalDots(y, count = 5, spacing = 30, color = "#d4a843", opacity = 0.5) {
  const dots = [];
  const startX = 540 - ((count - 1) * spacing) / 2;
  for (let i = 0; i < count; i++) {
    dots.push(makeDot(startX + i * spacing, y, 3, color, opacity));
  }
  return dots;
}

function wrap(objects) {
  return { version: "5.3.0", objects };
}

// ── Path-Based Islamic Design Helpers ──────────────────────────────────────────

function makePath(d, opts = {}) {
  return {
    type: "path", originX: "center", originY: "center",
    left: 540, top: 540, fill: "#d4a843", stroke: "", strokeWidth: 0,
    ...opts, path: d,
  };
}

function makeIslamicArch(left, top, w, h, color = "#d4a843", opacity = 1) {
  const hw = w / 2, hh = h / 2;
  const d = `M ${-hw} ${hh} C ${-hw} ${-hh * 0.1}, ${-hw * 0.12} ${-hh * 0.95}, 0 ${-hh} C ${hw * 0.12} ${-hh * 0.95}, ${hw} ${-hh * 0.1}, ${hw} ${hh}`;
  return makePath(d, { left, top, fill: "", stroke: color, strokeWidth: 2, opacity });
}

function makeFilledArch(left, top, w, h, color = "#d4a843", opacity = 0.06) {
  const hw = w / 2, hh = h / 2;
  const d = `M ${-hw} ${hh} C ${-hw} ${-hh * 0.1}, ${-hw * 0.12} ${-hh * 0.95}, 0 ${-hh} C ${hw * 0.12} ${-hh * 0.95}, ${hw} ${-hh * 0.1}, ${hw} ${hh} Z`;
  return makePath(d, { left, top, fill: color, opacity });
}

function makeMedallion(left, top, r, color = "#d4a843") {
  return [
    makeCircle({ left, top, radius: r, stroke: color, strokeWidth: 2, fill: "", opacity: 0.8 }),
    makeCircle({ left, top, radius: r * 0.78, stroke: color, strokeWidth: 1, fill: "", opacity: 0.35 }),
    makeCircle({ left, top, radius: r * 0.5, fill: color, stroke: "", opacity: 0.05 }),
    makeStarShape(left, top, r * 0.3, 8, color, 0.2),
  ];
}

function makeArabesqueCorner(corner, inset, color = "#d4a843", opacity = 0.4) {
  const s = 80;
  const d = `M 0 ${s} Q 0 0, ${s} 0 M ${s * 0.15} ${s * 0.85} Q ${s * 0.15} ${s * 0.15}, ${s * 0.85} ${s * 0.15}`;
  const base = { fill: "", stroke: color, strokeWidth: 1.5, opacity };
  switch (corner) {
    case "tl": return makePath(d, { ...base, left: inset + s / 2, top: inset + s / 2 });
    case "tr": return makePath(d, { ...base, left: 1080 - inset - s / 2, top: inset + s / 2, flipX: true });
    case "bl": return makePath(d, { ...base, left: inset + s / 2, top: 1080 - inset - s / 2, flipY: true });
    case "br": return makePath(d, { ...base, left: 1080 - inset - s / 2, top: 1080 - inset - s / 2, flipX: true, flipY: true });
  }
}

function makeArabesqueCorners(inset, color = "#d4a843", opacity = 0.4) {
  return [
    makeArabesqueCorner("tl", inset, color, opacity),
    makeArabesqueCorner("tr", inset, color, opacity),
    makeArabesqueCorner("bl", inset, color, opacity),
    makeArabesqueCorner("br", inset, color, opacity),
  ];
}

function makeDomeShape(left, top, w, h, color = "#d4a843", opacity = 0.06) {
  const hw = w / 2;
  const d = `M ${-hw} 0 A ${hw} ${h} 0 0 1 ${hw} 0 Z`;
  return makePath(d, { left, top, fill: color, opacity });
}

function makeCrescentMoon(left, top, r, color = "#d4a843", opacity = 1) {
  const ir = r * 0.82, ox = r * 0.25, oy = -r * 0.12;
  const d = [
    `M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 A ${r} ${r} 0 0 1 ${-r} 0`,
    `M ${ox - ir} ${oy} A ${ir} ${ir} 0 0 1 ${ox + ir} ${oy} A ${ir} ${ir} 0 0 1 ${ox - ir} ${oy}`,
  ].join(" ");
  return makePath(d, { left, top, fill: color, opacity, fillRule: "evenodd" });
}

function makeStarShape(left, top, r, points = 8, color = "#d4a843", opacity = 1) {
  const innerR = r * (points <= 6 ? 0.5 : 0.42);
  const parts = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const rad = i % 2 === 0 ? r : innerR;
    parts.push((i === 0 ? "M " : " L ") + (Math.cos(angle) * rad).toFixed(2) + " " + (Math.sin(angle) * rad).toFixed(2));
  }
  parts.push(" Z");
  return makePath(parts.join(""), { left, top, fill: color, opacity });
}

function makeIslamicBorder(y, color = "#d4a843", opacity = 0.3) {
  let d = "M 200 0";
  const segs = 10, sw = 680 / segs;
  for (let i = 0; i < segs; i++) {
    d += ` Q ${200 + i * sw + sw / 2} -10, ${200 + (i + 1) * sw} 0`;
  }
  return makePath(d, { left: 540, top: y, fill: "", stroke: color, strokeWidth: 1.5, opacity });
}

function makeVerticalLine(x, y1, y2, color = "#d4a843", opacity = 0.15) {
  return makeRect({ left: x, top: (y1 + y2) / 2, width: 1.5, height: Math.abs(y2 - y1), fill: color, stroke: "", opacity });
}

function makeCornerStars(inset, size = 14, color = "#d4a843", points = 8, opacity = 0.5) {
  const min = inset, max = 1080 - inset;
  return [
    makeStarShape(min, min, size, points, color, opacity),
    makeStarShape(max, min, size, points, color, opacity),
    makeStarShape(min, max, size, points, color, opacity),
    makeStarShape(max, max, size, points, color, opacity),
  ];
}

// ═══════════════════════════════════════════════════════════════════════════════
//  EID UL-FITR TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildEidGoldLuxuryTemplate() {
  return wrap([
    makeArtboard("#0a0a0a"),
    // Layered depth
    makeRect({ width: 1080, height: 500, top: 300, fill: "#111111", stroke: "", opacity: 0.6 }),
    makeRect({ width: 900, height: 1080, fill: "#0f0f0f", stroke: "", opacity: 0.3 }),
    // Grand Islamic arch
    makeIslamicArch(540, 340, 480, 420, "#d4a843", 0.7),
    makeIslamicArch(540, 340, 440, 380, "#d4a843", 0.25),
    makeFilledArch(540, 340, 460, 400, "#d4a843", 0.04),
    // Medallion at arch top
    ...makeMedallion(540, 200, 55, "#d4a843"),
    // Triple luxury frame
    makeFrame(20, "#d4a843", 1, 0.15),
    makeFrame(40, "#d4a843", 2, 1),
    makeFrame(60, "#d4a843", 1, 0.15),
    // Arabesque corners
    ...makeArabesqueCorners(40, "#d4a843", 0.35),
    // Corner stars
    ...makeCornerStars(40, 12, "#d4a843", 8, 0.5),
    // Decorative border top
    makeIslamicBorder(120, "#d4a843", 0.2),
    // Typography
    makeText("EID", {
      top: 400, fontSize: 140, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold", charSpacing: 400,
    }),
    makeText("MUBARAK", {
      top: 530, fontSize: 60, fontFamily: "Poppins",
      fill: "#ffffff", fontWeight: "300", charSpacing: 600,
    }),
    makeLine({ top: 610, width: 400, fill: "#d4a843", opacity: 0.4 }),
    makeStarShape(540, 610, 6, 8, "#d4a843", 0.6),
    makeText("Wishing you a blessed celebration\nfilled with joy and prosperity", {
      top: 710, fontSize: 22, fontFamily: "Poppins", fill: "#888888",
    }),
    // Bottom ornament
    makeIslamicBorder(850, "#d4a843", 0.15),
    ...makeHorizontalDots(900, 7, 24, "#d4a843", 0.3),
  ]);
}

export function buildMinimalEidFitrTemplate() {
  return wrap([
    makeArtboard("#0d3320"),
    // Subtle depth layers
    makeRect({ width: 1080, height: 400, top: 200, fill: "#1a5a3a", stroke: "", opacity: 0.15 }),
    // Islamic arch framing
    makeIslamicArch(540, 310, 320, 280, "#d4a843", 0.5),
    makeFilledArch(540, 310, 300, 260, "#d4a843", 0.04),
    // Medallion inside arch
    makeCircle({ top: 260, radius: 60, strokeWidth: 2, opacity: 0.7 }),
    makeStarShape(540, 260, 25, 8, "#d4a843", 0.25),
    // Side vertical lines
    makeVerticalLine(200, 300, 700, "#d4a843", 0.08),
    makeVerticalLine(880, 300, 700, "#d4a843", 0.08),
    // Typography
    makeText("Eid Mubarak", {
      top: 500, fontSize: 80, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold",
    }),
    makeText("May this blessed day bring you joy and peace", {
      top: 610, fontSize: 28, fontFamily: "Poppins", fill: "#e8dcc8", fontWeight: "normal",
    }),
    // Bottom decorative border
    makeIslamicBorder(750, "#d4a843", 0.25),
    ...makeHorizontalDots(800, 5, 20, "#d4a843", 0.4),
    // Subtle frame
    makeFrame(50, "#d4a843", 1, 0.12),
    ...makeCornerStars(50, 10, "#d4a843", 8, 0.3),
  ]);
}

export function buildCalligraphyEidTemplate() {
  return wrap([
    makeArtboard("#0a1628"),
    // Depth layer
    makeRect({ width: 1080, height: 500, top: 280, fill: "#0f1e3a", stroke: "", opacity: 0.3 }),
    // Grand arch with Arabic
    makeIslamicArch(540, 300, 380, 350, "#d4a843", 0.6),
    makeIslamicArch(540, 300, 340, 310, "#d4a843", 0.2),
    makeFilledArch(540, 300, 360, 330, "#d4a843", 0.04),
    // Star at arch peak
    makeStarShape(540, 155, 18, 8, "#d4a843", 0.5),
    // Arabesque corners
    ...makeArabesqueCorners(50, "#d4a843", 0.3),
    // Arabic calligraphy
    makeText("\u0639\u064A\u062F \u0645\u0628\u0627\u0631\u0643", {
      top: 370, fontSize: 100, fontFamily: "Amiri", fill: "#d4a843", fontWeight: "bold",
    }),
    makeLine({ top: 450, width: 300, opacity: 0.5 }),
    makeStarShape(540, 450, 5, 8, "#d4a843", 0.5),
    makeText("Eid Mubarak", {
      top: 530, fontSize: 48, fontFamily: "Playfair Display", fill: "#ffffff",
    }),
    makeText("Wishing you blessings and joy", {
      top: 630, fontSize: 24, fontFamily: "Poppins", fill: "#8899aa",
    }),
    // Bottom ornament
    makeIslamicBorder(780, "#d4a843", 0.2),
    makeDiamond(540, 830, 10, "#d4a843", 0.4),
    // Frame
    makeFrame(40, "#d4a843", 1, 0.15),
  ]);
}

export function buildEidRoyalEleganceTemplate() {
  return wrap([
    makeArtboard("#1a0a0a"),
    // Burgundy overlay
    makeRect({ width: 1080, height: 1080, fill: "#2d0a14", stroke: "", opacity: 0.5 }),
    makeRect({ width: 900, height: 500, top: 350, fill: "#3a1020", stroke: "", opacity: 0.15 }),
    // Elaborate golden frames
    makeFrame(30, "#c9a84c", 1, 0.2),
    makeFrame(50, "#c9a84c", 3, 0.8),
    makeFrame(70, "#c9a84c", 1, 0.2),
    // Arabesque corners
    ...makeArabesqueCorners(50, "#c9a84c", 0.45),
    ...makeCornerStars(50, 14, "#c9a84c", 8, 0.4),
    // Central arch
    makeIslamicArch(540, 300, 360, 300, "#c9a84c", 0.5),
    makeFilledArch(540, 300, 340, 280, "#c9a84c", 0.04),
    // Medallion in arch
    ...makeMedallion(540, 240, 50, "#c9a84c"),
    // Typography
    makeText("\u0639\u064A\u062F \u0645\u0628\u0627\u0631\u0643", {
      top: 420, fontSize: 70, fontFamily: "Amiri", fill: "#c9a84c",
    }),
    makeText("Eid Mubarak", {
      top: 520, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold",
    }),
    makeLine({ top: 590, width: 350, fill: "#c9a84c", opacity: 0.5 }),
    makeStarShape(540, 590, 5, 8, "#c9a84c", 0.5),
    makeText("May the blessings of Allah fill your life\nwith happiness and open all doors of success", {
      top: 680, fontSize: 20, fontFamily: "Poppins", fill: "#d4a0a0", lineHeight: 1.6,
    }),
    // Bottom
    makeIslamicBorder(820, "#c9a84c", 0.2),
    makeLine({ top: 900, width: 200, fill: "#c9a84c", opacity: 0.2 }),
  ]);
}

export function buildEidCrescentNightTemplate() {
  return wrap([
    makeArtboard("#050a18"),
    // Night sky gradient layers
    makeRect({ width: 1080, height: 540, top: 270, fill: "#0a1530", stroke: "", opacity: 0.6 }),
    makeRect({ width: 1080, height: 200, top: 100, fill: "#0f1f45", stroke: "", opacity: 0.3 }),
    // Star field
    ...makeStarField(18, "#ffffff"),
    // Crescent moon (path-based)
    makeCrescentMoon(540, 260, 100, "#d4a843", 1),
    // Moon glow
    makeCircle({ left: 520, top: 270, radius: 130, fill: "#d4a843", stroke: "", opacity: 0.03 }),
    // Dome silhouette at bottom
    makeDomeShape(540, 940, 600, 120, "#0a1530", 0.4),
    // Small stars near moon
    makeStarShape(420, 200, 8, 6, "#d4a843", 0.4),
    makeStarShape(660, 180, 6, 6, "#d4a843", 0.3),
    makeStarShape(380, 320, 5, 6, "#d4a843", 0.25),
    // Typography
    makeText("Eid\nMubarak", {
      top: 540, fontSize: 90, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 660, width: 200, fill: "#d4a843", opacity: 0.6 }),
    makeText("May this blessed occasion\nbring peace to your heart", {
      top: 750, fontSize: 22, fontFamily: "Poppins", fill: "#7a8aaa", lineHeight: 1.5,
    }),
    // Subtle frame
    makeFrame(40, "#d4a843", 1, 0.1),
    ...makeCornerStars(40, 8, "#d4a843", 6, 0.25),
  ]);
}

export function buildEidEmeraldGraceTemplate() {
  return wrap([
    makeArtboard("#0b2b1a"),
    // Layered depth
    makeRect({ width: 900, height: 900, fill: "#0e3320", stroke: "", opacity: 0.2 }),
    // Frames
    makeFrame(40, "#d4a843", 1, 0.2),
    makeFrame(60, "#c9a84c", 2, 0.6),
    // Arabesque corners
    ...makeArabesqueCorners(60, "#d4a843", 0.35),
    // Top decorative border
    makeIslamicBorder(100, "#d4a843", 0.25),
    makeDiamond(540, 100, 12, "#d4a843", 0.5),
    // Central medallion with arch
    makeIslamicArch(540, 350, 280, 250, "#d4a843", 0.4),
    ...makeMedallion(540, 310, 70, "#d4a843"),
    makeText("\u2726", {
      top: 310, fontSize: 32, fontFamily: "serif", fill: "#d4a843", opacity: 0.7,
    }),
    // Typography
    makeText("Eid Mubarak", {
      top: 520, fontSize: 76, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold",
    }),
    makeText("A celebration of faith, love & gratitude", {
      top: 620, fontSize: 22, fontFamily: "Poppins", fill: "#a8c8a8",
    }),
    // Bottom ornament
    makeIslamicBorder(750, "#d4a843", 0.2),
    makeDiamond(540, 750, 8, "#d4a843", 0.4),
    makeText("May Allah accept your prayers\nand fill your heart with joy", {
      top: 850, fontSize: 20, fontFamily: "Poppins", fill: "#6a8a6a", lineHeight: 1.6,
    }),
    // Bottom border
    makeIslamicBorder(980, "#d4a843", 0.2),
    ...makeCornerDots(70, 4, "#d4a843"),
  ]);
}

export function buildEidModernBoldTemplate() {
  return wrap([
    makeArtboard("#111111"),
    // Bold geometric layers
    makeRect({ width: 1080, height: 3, top: 80, fill: "#d4a843", stroke: "" }),
    makeRect({ width: 1080, height: 3, top: 1000, fill: "#d4a843", stroke: "" }),
    // Vertical accent lines
    makeVerticalLine(160, 200, 880, "#d4a843", 0.2),
    makeVerticalLine(920, 200, 880, "#d4a843", 0.2),
    // Geometric star pattern
    makeStarShape(540, 200, 40, 8, "#d4a843", 0.08),
    makeStarShape(540, 200, 25, 8, "#d4a843", 0.12),
    // Small arch outline
    makeIslamicArch(540, 200, 180, 160, "#d4a843", 0.2),
    // Large bold text
    makeText("EID", {
      top: 380, fontSize: 200, fontFamily: "Poppins",
      fill: "#d4a843", fontWeight: "bold", charSpacing: 200,
    }),
    makeText("MUBARAK", {
      top: 540, fontSize: 72, fontFamily: "Poppins",
      fill: "#ffffff", fontWeight: "100", charSpacing: 800,
    }),
    // Horizontal rule with star
    makeLine({ top: 640, width: 500, fill: "#333333" }),
    makeStarShape(540, 640, 6, 8, "#d4a843", 0.7),
    // Subtitle
    makeText("2025", {
      top: 720, fontSize: 60, fontFamily: "Poppins",
      fill: "#333333", fontWeight: "bold", charSpacing: 400,
    }),
    makeText("Celebrate with love & gratitude", {
      top: 820, fontSize: 22, fontFamily: "Poppins", fill: "#666666",
    }),
    // Corner stars
    ...makeCornerStars(80, 10, "#d4a843", 8, 0.3),
  ]);
}

export function buildEidWhiteGoldTemplate() {
  return wrap([
    makeArtboard("#faf7f0"),
    // Subtle warm circles for depth
    makeCircle({ left: 300, top: 200, radius: 200, fill: "#f0e8d0", stroke: "", opacity: 0.3 }),
    makeCircle({ left: 780, top: 850, radius: 180, fill: "#f0e8d0", stroke: "", opacity: 0.2 }),
    // Elegant frames
    makeFrame(50, "#c9a84c", 1, 0.3),
    makeFrame(65, "#c9a84c", 1, 0.12),
    // Islamic arch at top
    makeIslamicArch(540, 250, 280, 240, "#c9a84c", 0.25),
    makeFilledArch(540, 250, 260, 220, "#c9a84c", 0.03),
    // Small medallion
    makeCircle({ top: 180, radius: 30, stroke: "#c9a84c", strokeWidth: 1, opacity: 0.25 }),
    makeStarShape(540, 180, 12, 8, "#c9a84c", 0.2),
    // Arabic small
    makeText("\u0639\u064A\u062F \u0645\u0628\u0627\u0631\u0643", {
      top: 330, fontSize: 50, fontFamily: "Amiri", fill: "#c9a84c", opacity: 0.5,
    }),
    // Main text
    makeText("Eid\nMubarak", {
      top: 500, fontSize: 90, fontFamily: "Playfair Display",
      fill: "#2a2a2a", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 620, width: 250, fill: "#c9a84c", opacity: 0.4 }),
    makeStarShape(540, 620, 5, 8, "#c9a84c", 0.3),
    makeText("Wishing you a day filled with\nblessings and happiness", {
      top: 720, fontSize: 22, fontFamily: "Poppins", fill: "#8a8070", lineHeight: 1.5,
    }),
    // Bottom ornament
    makeIslamicBorder(860, "#c9a84c", 0.15),
    makeDiamond(540, 930, 8, "#c9a84c", 0.25),
    // Corner decorations
    ...makeArabesqueCorners(65, "#c9a84c", 0.2),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  EID UL-ADHA TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildGeometricEidAdhaTemplate() {
  return wrap([
    makeArtboard("#1a1a2e"),
    // Depth layer
    makeRect({ width: 900, height: 900, fill: "#1e1e35", stroke: "", opacity: 0.3 }),
    // Geometric arch
    makeIslamicArch(540, 320, 400, 340, "#d4a843", 0.5),
    makeFilledArch(540, 320, 370, 310, "#d4a843", 0.04),
    // Star at center
    makeStarShape(540, 200, 30, 8, "#d4a843", 0.15),
    // Frame with corner stars
    makeFrame(40, "#d4a843", 2, 0.7),
    makeFrame(60, "#d4a843", 1, 0.3),
    ...makeCornerStars(40, 14, "#d4a843", 8, 0.5),
    // Typography
    makeText("Eid ul-Adha\nMubarak", {
      top: 480, fontSize: 72, fill: "#ffffff", fontWeight: "bold",
    }),
    makeText("Celebrating Faith & Sacrifice", {
      top: 640, fontSize: 26, fontFamily: "Poppins", fill: "#d4a843",
    }),
    // Decorative border
    makeIslamicBorder(760, "#d4a843", 0.25),
    ...makeHorizontalDots(810, 5, 24, "#d4a843", 0.4),
    // Arabesque corners
    ...makeArabesqueCorners(60, "#d4a843", 0.3),
  ]);
}

export function buildAdhaDesertWarmthTemplate() {
  return wrap([
    makeArtboard("#2a1810"),
    // Warm overlay layers
    makeRect({ width: 1080, height: 1080, fill: "#3d2010", stroke: "", opacity: 0.3 }),
    makeRect({ width: 800, height: 500, top: 350, fill: "#4a2818", stroke: "", opacity: 0.1 }),
    // Ornate frame
    makeFrame(45, "#c9944c", 2, 0.7),
    ...makeArabesqueCorners(45, "#c9944c", 0.4),
    ...makeCornerStars(45, 12, "#c9944c", 8, 0.4),
    // Central arch with medallion
    makeIslamicArch(540, 300, 320, 280, "#c9944c", 0.6),
    makeFilledArch(540, 300, 300, 260, "#c9944c", 0.05),
    ...makeMedallion(540, 240, 50, "#c9944c"),
    // Text
    makeText("\u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649", {
      top: 420, fontSize: 65, fontFamily: "Amiri", fill: "#c9944c",
    }),
    makeText("Eid ul-Adha Mubarak", {
      top: 530, fontSize: 56, fontFamily: "Playfair Display",
      fill: "#f0e0c0", fontWeight: "bold",
    }),
    makeLine({ top: 600, width: 300, fill: "#c9944c", opacity: 0.5 }),
    makeStarShape(540, 600, 5, 8, "#c9944c", 0.5),
    makeText("In the spirit of sacrifice\nand devotion to Allah", {
      top: 690, fontSize: 22, fontFamily: "Poppins", fill: "#b09070", lineHeight: 1.5,
    }),
    // Bottom
    makeIslamicBorder(830, "#c9944c", 0.2),
    makeDiamond(540, 880, 10, "#c9944c", 0.3),
  ]);
}

export function buildAdhaMarbleLuxuryTemplate() {
  return wrap([
    makeArtboard("#f5f0e8"),
    // Subtle texture circles
    makeCircle({ left: 200, top: 200, radius: 200, fill: "#e8e0d0", stroke: "", opacity: 0.3 }),
    makeCircle({ left: 850, top: 800, radius: 180, fill: "#e8e0d0", stroke: "", opacity: 0.2 }),
    // Elegant frames
    makeFrame(50, "#8a7040", 2, 0.5),
    makeFrame(65, "#8a7040", 1, 0.15),
    // Arch at top
    makeIslamicArch(540, 220, 280, 200, "#8a7040", 0.2),
    // Top ornament
    makeLine({ top: 140, width: 400, fill: "#8a7040", opacity: 0.25 }),
    makeStarShape(540, 140, 8, 8, "#8a7040", 0.3),
    // Text
    makeText("Eid ul-Adha", {
      top: 380, fontSize: 80, fontFamily: "Playfair Display",
      fill: "#3a2a10", fontWeight: "bold",
    }),
    makeText("MUBARAK", {
      top: 480, fontSize: 40, fontFamily: "Poppins",
      fill: "#8a7040", fontWeight: "300", charSpacing: 600,
    }),
    makeLine({ top: 540, width: 250, fill: "#8a7040", opacity: 0.4 }),
    makeText("May your sacrifices be accepted\nand your prayers answered", {
      top: 640, fontSize: 22, fontFamily: "Poppins", fill: "#6a5a40", lineHeight: 1.5,
    }),
    makeText("\u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649 \u0645\u0628\u0627\u0631\u0643", {
      top: 780, fontSize: 36, fontFamily: "Amiri", fill: "#8a7040", opacity: 0.4,
    }),
    // Bottom ornament
    makeIslamicBorder(900, "#8a7040", 0.15),
    // Corner decorations
    ...makeArabesqueCorners(65, "#8a7040", 0.2),
  ]);
}

export function buildAdhaDeepGreenTemplate() {
  return wrap([
    makeArtboard("#0a2210"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#0e2a14", stroke: "", opacity: 0.25 }),
    // Triple frame
    makeFrame(35, "#6a9a4a", 1, 0.2),
    makeFrame(55, "#d4a843", 2, 0.6),
    makeFrame(75, "#6a9a4a", 1, 0.2),
    // Arabesque corners
    ...makeArabesqueCorners(55, "#d4a843", 0.35),
    // Central arch with medallion
    makeIslamicArch(540, 310, 300, 260, "#d4a843", 0.5),
    ...makeMedallion(540, 260, 55, "#d4a843"),
    makeText("\u2726", {
      top: 260, fontSize: 28, fontFamily: "serif", fill: "#d4a843", opacity: 0.5,
    }),
    // Text
    makeText("Eid ul-Adha\nMubarak", {
      top: 510, fontSize: 68, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold", lineHeight: 1.15,
    }),
    makeLine({ top: 630, width: 250, fill: "#6a9a4a", opacity: 0.5 }),
    makeStarShape(540, 630, 5, 8, "#d4a843", 0.4),
    makeText("The festival of sacrifice & devotion", {
      top: 710, fontSize: 22, fontFamily: "Poppins", fill: "#88aa78",
    }),
    makeText("May Allah bless you with His infinite mercy", {
      top: 790, fontSize: 20, fontFamily: "Poppins", fill: "#5a7a5a",
    }),
    // Bottom
    makeIslamicBorder(900, "#d4a843", 0.2),
  ]);
}

export function buildAdhaSacrificeGoldTemplate() {
  return wrap([
    makeArtboard("#0f0a05"),
    // Rich dark layers
    makeRect({ width: 1080, height: 500, top: 300, fill: "#1a1008", stroke: "", opacity: 0.3 }),
    // Rich dark frame
    makeFrame(30, "#d4a843", 1, 0.15),
    makeFrame(50, "#d4a843", 2, 0.8),
    // Arabesque + star corners
    ...makeArabesqueCorners(50, "#d4a843", 0.35),
    ...makeCornerStars(50, 12, "#d4a843", 8, 0.45),
    // Decorative arch top
    makeIslamicArch(540, 250, 350, 300, "#d4a843", 0.5),
    makeIslamicArch(540, 250, 310, 260, "#d4a843", 0.2),
    makeFilledArch(540, 250, 330, 280, "#d4a843", 0.04),
    // Medallion
    ...makeMedallion(540, 180, 50, "#d4a843"),
    // Arabic text
    makeText("\u0628\u0650\u0633\u0645\u0650 \u0627\u0644\u0644\u0647\u0650", {
      top: 180, fontSize: 32, fontFamily: "Amiri", fill: "#d4a843", opacity: 0.7,
    }),
    // Main text
    makeText("EID UL-ADHA", {
      top: 430, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold", charSpacing: 200,
    }),
    makeText("MUBARAK", {
      top: 520, fontSize: 48, fontFamily: "Poppins",
      fill: "#ffffff", fontWeight: "200", charSpacing: 600,
    }),
    makeLine({ top: 590, width: 400, fill: "#d4a843", opacity: 0.4 }),
    makeStarShape(540, 590, 5, 8, "#d4a843", 0.6),
    makeText("Honoring the spirit of Ibrahim (AS)\nthrough sacrifice and submission to Allah", {
      top: 680, fontSize: 20, fontFamily: "Poppins", fill: "#8a8070", lineHeight: 1.6,
    }),
    // Bottom
    makeIslamicBorder(830, "#d4a843", 0.2),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  RAMADAN TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildFloralRamadanTemplate() {
  return wrap([
    makeArtboard("#1a0a2e"),
    // Depth layers
    makeRect({ width: 1080, height: 500, top: 270, fill: "#220e3a", stroke: "", opacity: 0.3 }),
    // Grand arch
    makeIslamicArch(540, 280, 340, 300, "#d4a843", 0.5),
    makeFilledArch(540, 280, 320, 280, "#d4a843", 0.04),
    // Medallion inside arch
    ...makeMedallion(540, 210, 50, "#d4a843"),
    // Side accent dots
    makeDot(440, 210, 3, "#d4a843", 0.3),
    makeDot(640, 210, 3, "#d4a843", 0.3),
    // Arabesque corners
    ...makeArabesqueCorners(50, "#d4a843", 0.3),
    // Typography
    makeText("Ramadan\nKareem", {
      top: 480, fontSize: 80, fill: "#d4a843", fontWeight: "bold",
    }),
    makeText("May this holy month bring you\npeace and blessings", {
      top: 660, fontSize: 24, fontFamily: "Poppins", fill: "#e0d0f0",
    }),
    // Decorative border
    makeIslamicBorder(780, "#d4a843", 0.25),
    ...makeHorizontalDots(830, 5, 22, "#d4a843", 0.3),
    // Frame
    makeFrame(40, "#d4a843", 1, 0.15),
  ]);
}

export function buildRamadanIftarTemplate() {
  return wrap([
    makeArtboard("#1a0f2e"),
    // Depth
    makeRect({ width: 1080, height: 400, top: 200, fill: "#221440", stroke: "", opacity: 0.3 }),
    // Star field
    ...makeStarField(12, "#ffd700"),
    // Crescent moon (path-based)
    makeCrescentMoon(540, 260, 80, "#ffd700", 0.9),
    // Glow
    makeCircle({ left: 530, top: 265, radius: 100, fill: "#ffd700", stroke: "", opacity: 0.03 }),
    // Small stars
    makeStarShape(440, 200, 8, 6, "#ffd700", 0.4),
    makeStarShape(650, 190, 6, 6, "#ffd700", 0.3),
    // Typography
    makeText("Ramadan\nIftar Party", {
      top: 510, fontSize: 68, fill: "#ffd700", fontWeight: "bold",
    }),
    makeText("You Are Cordially Invited", {
      top: 660, fontSize: 30, fontFamily: "Poppins", fill: "#ffffff",
    }),
    makeLine({ top: 730, width: 280, fill: "#ffd700", opacity: 0.6 }),
    makeStarShape(540, 730, 5, 8, "#ffd700", 0.5),
    makeText("Join us for an evening of\nfood, prayer & fellowship", {
      top: 820, fontSize: 22, fontFamily: "Poppins", fill: "#c0a0e0",
    }),
    // Frame
    makeFrame(50, "#ffd700", 1, 0.12),
    ...makeCornerStars(50, 10, "#ffd700", 6, 0.3),
  ]);
}

export function buildRamadanCountdownTemplate() {
  return wrap([
    makeArtboard("#0d1f2d"),
    // Depth
    makeRect({ width: 1080, height: 400, top: 200, fill: "#132840", stroke: "", opacity: 0.25 }),
    // Crescent moon (path-based)
    makeCrescentMoon(540, 240, 85, "#d4a843", 0.9),
    // Moon glow
    makeCircle({ left: 530, top: 245, radius: 110, fill: "#d4a843", stroke: "", opacity: 0.03 }),
    // Stars
    ...makeStarField(10, "#d4a843", { x1: 200, x2: 880, y1: 100, y2: 350 }),
    makeStarShape(420, 180, 8, 6, "#d4a843", 0.35),
    makeStarShape(680, 160, 6, 6, "#d4a843", 0.3),
    // Typography
    makeText("Ramadan", {
      top: 440, fontSize: 90, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold",
    }),
    makeText("MUBARAK", {
      top: 540, fontSize: 44, fontFamily: "Poppins",
      fill: "#ffffff", fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 610, width: 300, fill: "#d4a843", opacity: 0.4 }),
    makeText("A month of blessings, mercy\nand forgiveness awaits", {
      top: 710, fontSize: 24, fontFamily: "Poppins", fill: "#6a8a9a",
    }),
    // Frame and corners
    makeFrame(45, "#d4a843", 1, 0.12),
    ...makeCornerStars(45, 10, "#d4a843", 8, 0.3),
  ]);
}

export function buildRamadanLanternGlowTemplate() {
  return wrap([
    makeArtboard("#0a0a1e"),
    // Sky gradient
    makeRect({ width: 1080, height: 400, top: 200, fill: "#0f1535", stroke: "", opacity: 0.5 }),
    // Stars
    ...makeStarField(15, "#ffd700", { x1: 100, x2: 980, y1: 60, y2: 300 }),
    // Lantern shapes (arch-topped)
    makeIslamicArch(280, 220, 50, 80, "#d4a843", 0.5),
    makeRect({ left: 280, top: 270, width: 50, height: 60, fill: "#d4a843", stroke: "", opacity: 0.04 }),
    makeLine({ left: 280, top: 160, width: 1, height: 30, fill: "#d4a843", opacity: 0.4 }),
    makeIslamicArch(800, 200, 50, 80, "#d4a843", 0.5),
    makeRect({ left: 800, top: 250, width: 50, height: 60, fill: "#d4a843", stroke: "", opacity: 0.04 }),
    makeLine({ left: 800, top: 140, width: 1, height: 30, fill: "#d4a843", opacity: 0.4 }),
    // Center lantern (larger)
    makeIslamicArch(540, 180, 65, 100, "#ffd700", 0.6),
    makeRect({ left: 540, top: 240, width: 65, height: 70, fill: "#ffd700", stroke: "", opacity: 0.04 }),
    makeLine({ left: 540, top: 110, width: 1, height: 30, fill: "#ffd700", opacity: 0.5 }),
    // Typography
    makeText("Ramadan\nKareem", {
      top: 480, fontSize: 80, fontFamily: "Playfair Display",
      fill: "#ffd700", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 600, width: 300, fill: "#ffd700", opacity: 0.4 }),
    makeStarShape(540, 600, 5, 8, "#ffd700", 0.5),
    makeText("The month of mercy & blessings", {
      top: 670, fontSize: 24, fontFamily: "Poppins", fill: "#8a8aaa",
    }),
    makeText("May your fasting and prayers\nbe accepted by Allah", {
      top: 780, fontSize: 20, fontFamily: "Poppins", fill: "#6a6a8a", lineHeight: 1.5,
    }),
    // Bottom
    makeIslamicBorder(910, "#ffd700", 0.2),
  ]);
}

export function buildRamadanRoyalPurpleTemplate() {
  return wrap([
    makeArtboard("#140a28"),
    // Purple layers
    makeRect({ width: 1080, height: 1080, fill: "#1f1040", stroke: "", opacity: 0.3 }),
    makeRect({ width: 800, height: 500, top: 350, fill: "#281550", stroke: "", opacity: 0.1 }),
    // Elaborate frame
    makeFrame(35, "#c9a0e0", 1, 0.15),
    makeFrame(55, "#d4a843", 2, 0.6),
    makeFrame(75, "#c9a0e0", 1, 0.15),
    // Arabesque corners
    ...makeArabesqueCorners(55, "#d4a843", 0.35),
    ...makeCornerStars(55, 12, "#d4a843", 8, 0.4),
    // Top crescent (path-based)
    makeCrescentMoon(540, 220, 60, "#d4a843", 0.9),
    // Arch around crescent
    makeIslamicArch(540, 260, 260, 220, "#d4a843", 0.3),
    // Text
    makeText("\u0631\u0645\u0636\u0627\u0646 \u0643\u0631\u064A\u0645", {
      top: 420, fontSize: 70, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeText("Ramadan Kareem", {
      top: 530, fontSize: 56, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold",
    }),
    makeLine({ top: 600, width: 300, fill: "#c9a0e0", opacity: 0.4 }),
    makeStarShape(540, 600, 5, 8, "#d4a843", 0.5),
    makeText("May this sacred month bring you\ncloser to Allah's infinite mercy", {
      top: 700, fontSize: 22, fontFamily: "Poppins", fill: "#b0a0c8", lineHeight: 1.5,
    }),
    // Bottom
    makeIslamicBorder(860, "#d4a843", 0.2),
  ]);
}

export function buildRamadanEmeraldTemplate() {
  return wrap([
    makeArtboard("#082418"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#0a2e1c", stroke: "", opacity: 0.2 }),
    // Frame
    makeFrame(50, "#2a6a3a", 1, 0.3),
    makeFrame(70, "#d4a843", 1, 0.5),
    // Crescent moon (path-based)
    makeCrescentMoon(540, 230, 70, "#d4a843", 0.9),
    // Arch around moon
    makeIslamicArch(540, 270, 280, 240, "#d4a843", 0.3),
    // Stars
    ...makeStarField(8, "#d4a843", { x1: 250, x2: 830, y1: 120, y2: 320 }),
    makeStarShape(430, 180, 8, 6, "#d4a843", 0.35),
    makeStarShape(660, 170, 6, 6, "#d4a843", 0.3),
    // Text
    makeText("Ramadan\nMubarak", {
      top: 490, fontSize: 76, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold", lineHeight: 1.15,
    }),
    makeText("Welcome the month of Quran", {
      top: 640, fontSize: 24, fontFamily: "Poppins", fill: "#88b898",
    }),
    makeLine({ top: 710, width: 250, fill: "#d4a843", opacity: 0.4 }),
    makeText("Fasting | Prayer | Charity", {
      top: 780, fontSize: 20, fontFamily: "Poppins",
      fill: "#5a8a6a", charSpacing: 100,
    }),
    // Bottom
    makeIslamicBorder(880, "#d4a843", 0.2),
    // Corner decorations
    ...makeArabesqueCorners(70, "#d4a843", 0.25),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  JUMMA MUBARAK TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildJummaMubarakTemplate() {
  return wrap([
    makeArtboard("#0d2137"),
    // Depth
    makeRect({ width: 1080, height: 500, top: 300, fill: "#112a45", stroke: "", opacity: 0.25 }),
    // Grand arch
    makeIslamicArch(540, 300, 380, 340, "#d4a843", 0.6),
    makeIslamicArch(540, 300, 340, 300, "#d4a843", 0.2),
    makeFilledArch(540, 300, 360, 320, "#d4a843", 0.04),
    // Medallion
    ...makeMedallion(540, 200, 50, "#d4a843"),
    // Frame
    makeFrame(30, "#d4a843", 1, 0.3),
    ...makeArabesqueCorners(30, "#d4a843", 0.3),
    // Arabic
    makeText("\u062C\u0645\u0639\u0629 \u0645\u0628\u0627\u0631\u0643\u0629", {
      top: 420, fontSize: 80, fontFamily: "Amiri", fill: "#d4a843", fontWeight: "bold",
    }),
    makeText("Jumma Mubarak", {
      top: 540, fontSize: 52, fontFamily: "Playfair Display", fill: "#ffffff",
    }),
    makeLine({ top: 610, width: 200, fill: "#d4a843", opacity: 0.5 }),
    makeStarShape(540, 610, 5, 8, "#d4a843", 0.5),
    makeText("May this blessed Friday bring you\npeace and barakah", {
      top: 710, fontSize: 24, fontFamily: "Poppins", fill: "#8899bb",
    }),
    // Bottom
    makeIslamicBorder(850, "#d4a843", 0.2),
  ]);
}

export function buildJummaSereneTemplate() {
  return wrap([
    makeArtboard("#f0f4f8"),
    // Soft depth
    makeCircle({ left: 750, top: 250, radius: 250, fill: "#e0e8f0", stroke: "", opacity: 0.3 }),
    makeCircle({ left: 300, top: 800, radius: 200, fill: "#e0e8f0", stroke: "", opacity: 0.2 }),
    // Soft frame
    makeFrame(50, "#2a5a8a", 1, 0.2),
    // Arch outline
    makeIslamicArch(540, 250, 240, 200, "#2a5a8a", 0.15),
    // Top ornament
    makeStarShape(540, 200, 12, 8, "#d4a843", 0.2),
    // Arabic calligraphy
    makeText("\u062C\u0645\u0639\u0629 \u0645\u0628\u0627\u0631\u0643\u0629", {
      top: 350, fontSize: 60, fontFamily: "Amiri", fill: "#2a5a8a", opacity: 0.7,
    }),
    makeText("Jumma\nMubarak", {
      top: 520, fontSize: 76, fontFamily: "Playfair Display",
      fill: "#1a3a5a", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 640, width: 200, fill: "#d4a843", opacity: 0.4 }),
    makeText("\"The best day on which the sun rises\nis Friday.\"", {
      top: 730, fontSize: 20, fontFamily: "Poppins",
      fill: "#6a7a8a", fontStyle: "italic", lineHeight: 1.5,
    }),
    makeText("Prophet Muhammad \u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
      top: 810, fontSize: 16, fontFamily: "Poppins", fill: "#8a8a8a",
    }),
    // Bottom
    makeIslamicBorder(920, "#2a5a8a", 0.1),
    ...makeArabesqueCorners(50, "#2a5a8a", 0.12),
  ]);
}

export function buildJummaGoldenArchTemplate() {
  return wrap([
    makeArtboard("#0a1a0a"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#0e2210", stroke: "", opacity: 0.2 }),
    // Layered arches
    makeIslamicArch(540, 330, 440, 400, "#d4a843", 0.12),
    makeIslamicArch(540, 330, 380, 350, "#d4a843", 0.25),
    makeIslamicArch(540, 330, 320, 300, "#d4a843", 0.4),
    makeFilledArch(540, 330, 340, 320, "#d4a843", 0.03),
    // Medallion in arch center
    ...makeMedallion(540, 220, 45, "#d4a843"),
    // Arabic in arch
    makeText("\u062C\u0645\u0639\u0629\u0640", {
      top: 220, fontSize: 40, fontFamily: "Amiri", fill: "#d4a843", opacity: 0.7,
    }),
    // Main text
    makeText("Jumma\nMubarak", {
      top: 530, fontSize: 80, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 660, width: 280, fill: "#d4a843", opacity: 0.4 }),
    makeStarShape(540, 660, 5, 8, "#d4a843", 0.5),
    makeText("Send blessings upon the Prophet \u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
      top: 740, fontSize: 20, fontFamily: "Poppins", fill: "#6a8a6a",
    }),
    makeText("May Allah accept your prayers", {
      top: 810, fontSize: 20, fontFamily: "Poppins", fill: "#4a6a4a",
    }),
    // Frame with corners
    makeFrame(50, "#d4a843", 1, 0.15),
    ...makeArabesqueCorners(50, "#d4a843", 0.3),
  ]);
}

export function buildJummaMinimalWhiteTemplate() {
  return wrap([
    makeArtboard("#ffffff"),
    // Ultra-minimal arch hint
    makeIslamicArch(540, 300, 200, 180, "#e0e0e0", 0.3),
    // Geometric star
    makeStarShape(540, 250, 20, 8, "#d4a843", 0.1),
    // Top line
    makeLine({ top: 250, width: 400, fill: "#e0e0e0" }),
    makeText("JUMMA", {
      top: 400, fontSize: 100, fontFamily: "Poppins",
      fill: "#1a1a1a", fontWeight: "bold", charSpacing: 300,
    }),
    makeText("MUBARAK", {
      top: 510, fontSize: 50, fontFamily: "Poppins",
      fill: "#d4a843", fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 580, width: 80, fill: "#d4a843" }),
    makeText("Friday Blessings", {
      top: 660, fontSize: 24, fontFamily: "Poppins", fill: "#999999",
    }),
    makeLine({ top: 800, width: 400, fill: "#e0e0e0" }),
    // Subtle corner stars
    ...makeCornerStars(60, 8, "#d4a843", 8, 0.12),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SHAB-E-BARAT TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildOrnateShabEBaratTemplate() {
  return wrap([
    makeArtboard("#0f0f23"),
    // Night sky layers
    makeRect({ width: 1080, height: 500, top: 250, fill: "#141430", stroke: "", opacity: 0.3 }),
    // Star field
    ...makeStarField(14, "#d4a843", { x1: 100, x2: 980, y1: 80, y2: 380 }),
    // Crescent moon
    makeCrescentMoon(540, 200, 60, "#e0d8f0", 0.8),
    makeCircle({ left: 530, top: 205, radius: 80, fill: "#e0d8f0", stroke: "", opacity: 0.03 }),
    // Small stars
    makeStarShape(420, 160, 8, 6, "#d4a843", 0.4),
    makeStarShape(670, 150, 6, 6, "#d4a843", 0.3),
    // Arch
    makeIslamicArch(540, 260, 300, 260, "#d4a843", 0.2),
    // Typography
    makeText("Shab-e-Barat\nMubarak", {
      top: 460, fontSize: 72, fill: "#ffffff", fontWeight: "bold",
    }),
    makeText("The Night of Forgiveness", {
      top: 620, fontSize: 28, fontFamily: "Poppins", fill: "#d4a843",
    }),
    makeText("May Allah forgive all your sins\nand bless you with His mercy", {
      top: 740, fontSize: 22, fontFamily: "Poppins", fill: "#8888aa",
    }),
    makeLine({ top: 860, width: 200, fill: "#d4a843", opacity: 0.3 }),
    makeFrame(45, "#d4a843", 1, 0.1),
  ]);
}

export function buildShabBaratStarlightTemplate() {
  return wrap([
    makeArtboard("#08081a"),
    // Dense star field
    ...makeStarField(25, "#c0c0ff", { x1: 50, x2: 1030, y1: 50, y2: 500 }),
    // Crescent moon (path-based)
    makeCrescentMoon(540, 210, 70, "#e0d8f0", 0.9),
    // Moon glow
    makeCircle({ left: 530, top: 215, radius: 90, fill: "#c0c0ff", stroke: "", opacity: 0.03 }),
    // Star accents
    makeStarShape(440, 170, 8, 6, "#c0c0ff", 0.35),
    makeStarShape(660, 160, 6, 6, "#c0c0ff", 0.3),
    // Dome silhouette
    makeDomeShape(540, 930, 500, 80, "#08081a", 0.6),
    // Frame
    makeFrame(50, "#8080c0", 1, 0.15),
    ...makeCornerStars(50, 8, "#8080c0", 6, 0.2),
    // Typography
    makeText("Shab-e-Barat", {
      top: 430, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#e0d8f0", fontWeight: "bold",
    }),
    makeText("THE NIGHT OF SALVATION", {
      top: 520, fontSize: 22, fontFamily: "Poppins",
      fill: "#d4a843", charSpacing: 300,
    }),
    makeLine({ top: 580, width: 300, fill: "#8080c0", opacity: 0.3 }),
    makeText("On this blessed night, destinies are\nwritten and sins are forgiven", {
      top: 670, fontSize: 22, fontFamily: "Poppins", fill: "#8080b0", lineHeight: 1.5,
    }),
    makeText("Seek His forgiveness & mercy", {
      top: 780, fontSize: 20, fontFamily: "Poppins", fill: "#6060a0",
    }),
    makeIslamicBorder(890, "#8080c0", 0.15),
  ]);
}

export function buildShabBaratMercyTemplate() {
  return wrap([
    makeArtboard("#0a0a20"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#0e0e28", stroke: "", opacity: 0.25 }),
    // Elaborate frame
    makeFrame(40, "#9a8ac0", 1, 0.2),
    makeFrame(60, "#d4a843", 2, 0.5),
    ...makeArabesqueCorners(60, "#d4a843", 0.3),
    ...makeCornerStars(60, 10, "#d4a843", 8, 0.35),
    // Central arch + medallion
    makeIslamicArch(540, 310, 300, 260, "#d4a843", 0.5),
    makeFilledArch(540, 310, 280, 240, "#d4a843", 0.04),
    ...makeMedallion(540, 250, 50, "#d4a843"),
    // Arabic
    makeText("\u0644\u064A\u0644\u0629 \u0627\u0644\u0628\u0631\u0627\u0621\u0629", {
      top: 250, fontSize: 26, fontFamily: "Amiri", fill: "#d4a843", opacity: 0.7,
    }),
    // Typography
    makeText("Shab-e-Barat\nMubarak", {
      top: 480, fontSize: 68, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold", lineHeight: 1.15,
    }),
    makeLine({ top: 600, width: 250, fill: "#d4a843", opacity: 0.4 }),
    makeText("A night of divine mercy\nand everlasting forgiveness", {
      top: 700, fontSize: 22, fontFamily: "Poppins", fill: "#a098c0", lineHeight: 1.5,
    }),
    makeText("May Allah write a beautiful\ndestiny for you", {
      top: 820, fontSize: 20, fontFamily: "Poppins", fill: "#7070a0", lineHeight: 1.5,
    }),
    makeIslamicBorder(940, "#d4a843", 0.15),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  MILAD-UN-NABI TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildMiladUnNabiTemplate() {
  return wrap([
    makeArtboard("#0a2818"),
    // Depth
    makeRect({ width: 900, height: 500, top: 350, fill: "#0e3020", stroke: "", opacity: 0.2 }),
    // Arch framing
    makeIslamicArch(540, 310, 340, 300, "#d4a843", 0.5),
    makeFilledArch(540, 310, 320, 280, "#d4a843", 0.04),
    // Medallion
    ...makeMedallion(540, 240, 55, "#d4a843"),
    makeText("\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
      top: 240, fontSize: 24, fontFamily: "Amiri", fill: "#d4a843",
    }),
    // Typography
    makeText("Eid Milad-un-Nabi", {
      top: 480, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold",
    }),
    makeText("Celebrating the Birth of\nProphet Muhammad (PBUH)", {
      top: 610, fontSize: 26, fontFamily: "Poppins", fill: "#b8d4b8",
    }),
    makeLine({ top: 720, width: 250, opacity: 0.5 }),
    makeStarShape(540, 720, 5, 8, "#d4a843", 0.5),
    makeText("May his teachings guide your path", {
      top: 790, fontSize: 22, fontFamily: "Poppins", fill: "#7a9a7a",
    }),
    // Frame and corners
    makeFrame(40, "#d4a843", 1, 0.2),
    ...makeArabesqueCorners(40, "#d4a843", 0.3),
    makeIslamicBorder(900, "#d4a843", 0.15),
  ]);
}

export function buildMiladGreenGoldTemplate() {
  return wrap([
    makeArtboard("#0a200a"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#0e2a0e", stroke: "", opacity: 0.2 }),
    // Frame
    makeFrame(40, "#d4a843", 2, 0.6),
    makeFrame(60, "#2a6a2a", 1, 0.3),
    ...makeArabesqueCorners(40, "#d4a843", 0.35),
    ...makeCornerStars(40, 12, "#d4a843", 8, 0.4),
    // Central star + arch
    makeIslamicArch(540, 300, 260, 220, "#d4a843", 0.4),
    makeStarShape(540, 250, 35, 8, "#d4a843", 0.1),
    makeStarShape(540, 250, 22, 8, "#d4a843", 0.15),
    makeCircle({ top: 250, radius: 45, stroke: "#d4a843", strokeWidth: 2, opacity: 0.5 }),
    makeText("\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
      top: 250, fontSize: 18, fontFamily: "Amiri", fill: "#d4a843",
    }),
    // Text
    makeText("Milad-un-Nabi", {
      top: 450, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold",
    }),
    makeText("MUBARAK", {
      top: 530, fontSize: 36, fontFamily: "Poppins",
      fill: "#ffffff", fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 590, width: 300, fill: "#d4a843", opacity: 0.4 }),
    makeText("\"Indeed, Allah and His angels send\nblessings upon the Prophet\"", {
      top: 690, fontSize: 20, fontFamily: "Poppins",
      fill: "#88aa88", fontStyle: "italic", lineHeight: 1.5,
    }),
    makeText("Surah Al-Ahzab 33:56", {
      top: 780, fontSize: 16, fontFamily: "Poppins", fill: "#5a8a5a",
    }),
    makeIslamicBorder(890, "#d4a843", 0.2),
  ]);
}

export function buildMiladCalligraphyTemplate() {
  return wrap([
    makeArtboard("#0f0a1e"),
    // Depth
    makeRect({ width: 1080, height: 500, top: 350, fill: "#15103a", stroke: "", opacity: 0.2 }),
    // Purple-gold frame
    makeFrame(50, "#d4a843", 1, 0.2),
    ...makeArabesqueCorners(50, "#d4a843", 0.3),
    // Large arch with medallion
    makeIslamicArch(540, 370, 400, 380, "#d4a843", 0.15),
    makeIslamicArch(540, 370, 350, 330, "#d4a843", 0.3),
    makeFilledArch(540, 370, 370, 350, "#d4a843", 0.03),
    // Medallion
    ...makeMedallion(540, 260, 60, "#d4a843"),
    // Arabic
    makeText("\u0645\u062D\u0645\u062F \u0631\u0633\u0648\u0644 \u0627\u0644\u0644\u0647", {
      top: 240, fontSize: 36, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeText("\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
      top: 300, fontSize: 22, fontFamily: "Amiri", fill: "#d4a843", opacity: 0.7,
    }),
    makeLine({ top: 380, width: 200, fill: "#d4a843", opacity: 0.4 }),
    makeText("Milad-un-Nabi\nMubarak", {
      top: 500, fontSize: 60, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold", lineHeight: 1.15,
    }),
    makeText("The beloved of Allah", {
      top: 620, fontSize: 24, fontFamily: "Poppins", fill: "#a090c0",
    }),
    makeText("Follow his Sunnah, earn his Shafa'ah", {
      top: 700, fontSize: 20, fontFamily: "Poppins", fill: "#7070a0",
    }),
    makeIslamicBorder(830, "#d4a843", 0.15),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ISLAMIC NEW YEAR TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildMinimalIslamicNewYearTemplate() {
  return wrap([
    makeArtboard("#ffffff"),
    // Subtle arch
    makeIslamicArch(540, 300, 200, 180, "#0d3320", 0.08),
    // Geometric accents
    makeStarShape(540, 250, 25, 8, "#d4a843", 0.15),
    makeStarShape(540, 250, 16, 8, "#0d3320", 0.1),
    // Typography
    makeText("Happy\nIslamic New Year", {
      top: 450, fontSize: 64, fill: "#0d3320", fontWeight: "bold",
    }),
    makeText("A fresh start, a new beginning", {
      top: 610, fontSize: 24, fontFamily: "Poppins", fill: "#6b7280",
    }),
    makeLine({ top: 750, width: 200, fill: "#d4a843", opacity: 0.4 }),
    makeStarShape(540, 750, 5, 8, "#d4a843", 0.3),
    // Subtle corners
    ...makeCornerStars(60, 8, "#d4a843", 8, 0.1),
  ]);
}

export function buildNewYearMidnightTemplate() {
  return wrap([
    makeArtboard("#050510"),
    // Night sky layers
    makeRect({ width: 1080, height: 400, top: 200, fill: "#0a0a20", stroke: "", opacity: 0.3 }),
    // Stars
    ...makeStarField(20, "#d4a843", { x1: 80, x2: 1000, y1: 60, y2: 450 }),
    // Crescent (path-based)
    makeCrescentMoon(540, 210, 60, "#d4a843", 0.9),
    makeCircle({ left: 530, top: 215, radius: 80, fill: "#d4a843", stroke: "", opacity: 0.03 }),
    // Star accents
    makeStarShape(440, 170, 8, 6, "#d4a843", 0.4),
    makeStarShape(660, 160, 6, 6, "#d4a843", 0.3),
    // Dome silhouette
    makeDomeShape(540, 930, 500, 80, "#050510", 0.5),
    // Frame
    makeFrame(50, "#d4a843", 1, 0.15),
    ...makeCornerStars(50, 8, "#d4a843", 8, 0.25),
    // Text
    makeText("HAPPY", {
      top: 400, fontSize: 40, fontFamily: "Poppins",
      fill: "#d4a843", fontWeight: "300", charSpacing: 600,
    }),
    makeText("Islamic\nNew Year", {
      top: 530, fontSize: 80, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 660, width: 300, fill: "#d4a843", opacity: 0.4 }),
    makeText("1447 Hijri", {
      top: 730, fontSize: 36, fontFamily: "Poppins", fill: "#d4a843", fontWeight: "300",
    }),
    makeText("A new chapter of faith begins", {
      top: 820, fontSize: 22, fontFamily: "Poppins", fill: "#666680",
    }),
  ]);
}

export function buildNewYearFreshStartTemplate() {
  return wrap([
    makeArtboard("#f5f5f0"),
    // Clean design
    makeFrame(60, "#0d3320", 2, 0.4),
    // Arch outline
    makeIslamicArch(540, 280, 240, 200, "#0d3320", 0.1),
    // Top ornament
    makeLine({ top: 200, width: 500, fill: "#d4a843", opacity: 0.25 }),
    makeStarShape(540, 200, 8, 8, "#d4a843", 0.3),
    // Year (large, background)
    makeText("1447", {
      top: 340, fontSize: 120, fontFamily: "Playfair Display",
      fill: "#0d3320", fontWeight: "bold", opacity: 0.08,
    }),
    makeText("Islamic\nNew Year", {
      top: 490, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#0d3320", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeText("MUHARRAM", {
      top: 610, fontSize: 28, fontFamily: "Poppins",
      fill: "#d4a843", charSpacing: 400,
    }),
    makeLine({ top: 670, width: 200, fill: "#d4a843", opacity: 0.4 }),
    makeText("New hopes, new prayers\na fresh journey of faith", {
      top: 760, fontSize: 22, fontFamily: "Poppins", fill: "#6a7a6a", lineHeight: 1.5,
    }),
    makeLine({ top: 880, width: 500, fill: "#d4a843", opacity: 0.25 }),
    ...makeArabesqueCorners(60, "#0d3320", 0.12),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  LAYLAT AL-QADR TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildQadrNightPowerTemplate() {
  return wrap([
    makeArtboard("#030312"),
    // Celestial layers
    makeRect({ width: 1080, height: 500, top: 250, fill: "#0a0825", stroke: "", opacity: 0.4 }),
    makeCircle({ top: 300, radius: 200, fill: "#1a1040", stroke: "", opacity: 0.3 }),
    makeCircle({ top: 300, radius: 120, fill: "#2a1860", stroke: "", opacity: 0.2 }),
    // Dense star field
    ...makeStarField(30, "#e0d0ff", { x1: 50, x2: 1030, y1: 50, y2: 500 }),
    // Central celestial glow
    makeStarShape(540, 270, 40, 8, "#d4a843", 0.06),
    makeStarShape(540, 270, 25, 8, "#d4a843", 0.1),
    // Arch
    makeIslamicArch(540, 320, 380, 340, "#d4a843", 0.2),
    // Frame
    makeFrame(40, "#d4a843", 1, 0.1),
    ...makeCornerStars(40, 8, "#d4a843", 6, 0.2),
    // Arabic
    makeText("\u0644\u064A\u0644\u0629 \u0627\u0644\u0642\u062F\u0631", {
      top: 280, fontSize: 70, fontFamily: "Amiri", fill: "#d4a843",
    }),
    // English
    makeText("Laylat al-Qadr", {
      top: 470, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold",
    }),
    makeText("THE NIGHT OF POWER", {
      top: 550, fontSize: 22, fontFamily: "Poppins",
      fill: "#d4a843", charSpacing: 300,
    }),
    makeLine({ top: 610, width: 300, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Better than a thousand months\"", {
      top: 690, fontSize: 22, fontFamily: "Poppins",
      fill: "#a090c0", fontStyle: "italic",
    }),
    makeText("Surah Al-Qadr 97:3", {
      top: 740, fontSize: 16, fontFamily: "Poppins", fill: "#7060a0",
    }),
    makeText("Seek it in the odd nights\nof the last ten days of Ramadan", {
      top: 840, fontSize: 20, fontFamily: "Poppins", fill: "#6060a0", lineHeight: 1.5,
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

export function buildQadrCelestialTemplate() {
  return wrap([
    makeArtboard("#0a0820"),
    // Celestial glow layers
    makeCircle({ top: 250, radius: 250, fill: "#0f0d30", stroke: "", opacity: 0.5 }),
    makeCircle({ top: 250, radius: 150, fill: "#1a1550", stroke: "", opacity: 0.3 }),
    // Stars
    ...makeStarField(20, "#ffffff", { x1: 80, x2: 1000, y1: 50, y2: 400 }),
    // Central star burst
    makeStarShape(540, 250, 45, 12, "#d4a843", 0.06),
    makeStarShape(540, 250, 30, 8, "#d4a843", 0.12),
    makeStarShape(540, 250, 15, 8, "#d4a843", 0.25),
    // Radiating star accents
    makeStarShape(540, 190, 5, 6, "#d4a843", 0.3),
    makeStarShape(540, 310, 5, 6, "#d4a843", 0.3),
    makeStarShape(480, 250, 5, 6, "#d4a843", 0.3),
    makeStarShape(600, 250, 5, 6, "#d4a843", 0.3),
    // Text
    makeText("Laylat\nal-Qadr", {
      top: 500, fontSize: 80, fontFamily: "Playfair Display",
      fill: "#d4a843", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeLine({ top: 640, width: 200, fill: "#ffffff", opacity: 0.2 }),
    makeText("The night that is better\nthan a thousand months", {
      top: 730, fontSize: 22, fontFamily: "Poppins", fill: "#8a80b0", lineHeight: 1.5,
    }),
    makeText("May Allah grant you its blessings", {
      top: 840, fontSize: 20, fontFamily: "Poppins", fill: "#6060a0",
    }),
    makeFrame(50, "#d4a843", 1, 0.08),
    ...makeCornerStars(50, 8, "#d4a843", 6, 0.2),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SHAB-E-MERAJ TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildMerajAscensionTemplate() {
  return wrap([
    makeArtboard("#050520"),
    // Ascending light beam
    makeRect({ left: 540, top: 400, width: 120, height: 800, fill: "#d4a843", stroke: "", opacity: 0.02 }),
    makeRect({ left: 540, top: 400, width: 60, height: 800, fill: "#d4a843", stroke: "", opacity: 0.03 }),
    makeRect({ left: 540, top: 400, width: 20, height: 800, fill: "#d4a843", stroke: "", opacity: 0.05 }),
    // Stars
    ...makeStarField(18, "#c0c0ff", { x1: 80, x2: 1000, y1: 50, y2: 350 }),
    // Central glow with star
    makeCircle({ top: 200, radius: 80, fill: "#d4a843", stroke: "", opacity: 0.04 }),
    makeStarShape(540, 200, 20, 8, "#d4a843", 0.2),
    // Arch outline
    makeIslamicArch(540, 280, 280, 240, "#d4a843", 0.2),
    // Dome silhouette
    makeDomeShape(540, 940, 500, 80, "#050520", 0.5),
    // Frame
    makeFrame(45, "#d4a843", 1, 0.1),
    ...makeCornerStars(45, 8, "#d4a843", 6, 0.2),
    // Arabic
    makeText("\u0644\u064A\u0644\u0629 \u0627\u0644\u0645\u0639\u0631\u0627\u062C", {
      top: 370, fontSize: 50, fontFamily: "Amiri", fill: "#d4a843", opacity: 0.8,
    }),
    // English
    makeText("Shab-e-Meraj", {
      top: 490, fontSize: 72, fontFamily: "Playfair Display",
      fill: "#ffffff", fontWeight: "bold",
    }),
    makeText("THE NIGHT OF ASCENSION", {
      top: 570, fontSize: 20, fontFamily: "Poppins",
      fill: "#d4a843", charSpacing: 300,
    }),
    makeLine({ top: 630, width: 250, fill: "#d4a843", opacity: 0.3 }),
    makeText("The miraculous journey of\nProphet Muhammad \u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
      top: 730, fontSize: 20, fontFamily: "Poppins", fill: "#8080b0", lineHeight: 1.5,
    }),
    makeText("From Masjid al-Haram to Masjid al-Aqsa\nand then to the heavens", {
      top: 850, fontSize: 18, fontFamily: "Poppins", fill: "#6060a0", lineHeight: 1.5,
    }),
  ]);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  GENERAL ISLAMIC TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

export function buildIslamicGeometricTemplate() {
  return wrap([
    makeArtboard("#0a1a2a"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#0e2035", stroke: "", opacity: 0.2 }),
    // Geometric pattern: nested rotated squares
    makeRect({ width: 400, height: 400, stroke: "#d4a843", strokeWidth: 1, opacity: 0.08, fill: "", top: 350 }),
    makeRect({ width: 350, height: 350, stroke: "#d4a843", strokeWidth: 1, opacity: 0.12, fill: "", angle: 15, top: 350 }),
    makeRect({ width: 300, height: 300, stroke: "#d4a843", strokeWidth: 1, opacity: 0.18, fill: "", angle: 30, top: 350 }),
    makeRect({ width: 250, height: 250, stroke: "#d4a843", strokeWidth: 1, opacity: 0.22, fill: "", angle: 45, top: 350 }),
    // Center medallion
    ...makeMedallion(540, 350, 60, "#d4a843"),
    // Islamic arch outline
    makeIslamicArch(540, 400, 350, 300, "#d4a843", 0.1),
    // Frame
    makeFrame(40, "#d4a843", 2, 0.5),
    ...makeCornerStars(40, 12, "#d4a843", 8, 0.4),
    // Text
    makeText("In the name of Allah", {
      top: 600, fontSize: 40, fontFamily: "Playfair Display", fill: "#d4a843",
    }),
    makeText("The Most Gracious, The Most Merciful", {
      top: 670, fontSize: 22, fontFamily: "Poppins", fill: "#8a9ab0",
    }),
    makeLine({ top: 740, width: 250, fill: "#d4a843", opacity: 0.3 }),
    makeText("May His guidance illuminate your path", {
      top: 810, fontSize: 20, fontFamily: "Poppins", fill: "#6080a0",
    }),
    makeIslamicBorder(910, "#d4a843", 0.15),
  ]);
}

export function buildIslamicTranquilTemplate() {
  return wrap([
    makeArtboard("#f0f5f0"),
    // Soft depth circles
    makeCircle({ left: 800, top: 200, radius: 300, fill: "#e0ece0", stroke: "", opacity: 0.3 }),
    makeCircle({ left: 280, top: 850, radius: 250, fill: "#e0ece0", stroke: "", opacity: 0.2 }),
    // Subtle frame
    makeFrame(60, "#2a5a3a", 1, 0.15),
    // Arch outline
    makeIslamicArch(540, 330, 260, 220, "#2a5a3a", 0.1),
    // Arabic bismillah
    makeText("\u0628\u0650\u0633\u0645\u0650 \u0627\u0644\u0644\u0647\u0650 \u0627\u0644\u0631\u0651\u064E\u062D\u0645\u0670\u0646\u0650 \u0627\u0644\u0631\u0651\u064E\u062D\u064A\u0645\u0650", {
      top: 350, fontSize: 48, fontFamily: "Amiri", fill: "#2a5a3a", opacity: 0.7,
    }),
    makeLine({ top: 420, width: 200, fill: "#d4a843", opacity: 0.3 }),
    makeStarShape(540, 420, 5, 8, "#d4a843", 0.25),
    makeText("Peace &\nBlessings", {
      top: 540, fontSize: 76, fontFamily: "Playfair Display",
      fill: "#1a3a2a", fontWeight: "bold", lineHeight: 1.1,
    }),
    makeText("May Allah fill your heart with tranquility", {
      top: 670, fontSize: 22, fontFamily: "Poppins", fill: "#5a7a6a",
    }),
    makeLine({ top: 740, width: 200, fill: "#d4a843", opacity: 0.25 }),
    makeText("\"Verily, in the remembrance of Allah\ndo hearts find rest\"", {
      top: 830, fontSize: 20, fontFamily: "Poppins",
      fill: "#7a8a7a", fontStyle: "italic", lineHeight: 1.5,
    }),
    makeText("Surah Ar-Ra'd 13:28", {
      top: 910, fontSize: 14, fontFamily: "Poppins", fill: "#9aaa9a",
    }),
    ...makeArabesqueCorners(60, "#2a5a3a", 0.1),
  ]);
}

export function buildIslamicModernFaithTemplate() {
  return wrap([
    makeArtboard("#1a1a1a"),
    // Modern accents
    makeRect({ left: 540, top: 100, width: 600, height: 3, fill: "#d4a843", stroke: "" }),
    makeRect({ left: 540, top: 980, width: 600, height: 3, fill: "#d4a843", stroke: "" }),
    // Side lines
    makeVerticalLine(140, 250, 830, "#d4a843", 0.2),
    makeVerticalLine(940, 250, 830, "#d4a843", 0.2),
    // Geometric star accent
    makeStarShape(540, 200, 30, 8, "#d4a843", 0.08),
    // Text
    makeText("ALLAH", {
      top: 320, fontSize: 120, fontFamily: "Poppins",
      fill: "#d4a843", fontWeight: "bold", charSpacing: 300,
    }),
    makeText("IS SUFFICIENT", {
      top: 440, fontSize: 40, fontFamily: "Poppins",
      fill: "#ffffff", fontWeight: "200", charSpacing: 300,
    }),
    makeLine({ top: 510, width: 100, fill: "#d4a843" }),
    makeText("\u062D\u0633\u0628\u0646\u0627 \u0627\u0644\u0644\u0647 \u0648\u0646\u0639\u0645 \u0627\u0644\u0648\u0643\u064A\u0644", {
      top: 600, fontSize: 50, fontFamily: "Amiri", fill: "#d4a843", opacity: 0.6,
    }),
    makeText("Allah is sufficient for us and He is\nthe best Disposer of affairs", {
      top: 720, fontSize: 20, fontFamily: "Poppins", fill: "#888888", lineHeight: 1.5,
    }),
    makeText("Surah Aal-e-Imran 3:173", {
      top: 800, fontSize: 16, fontFamily: "Poppins", fill: "#555555",
    }),
    // Corner stars
    ...makeCornerStars(70, 10, "#d4a843", 8, 0.2),
  ]);
}

export function buildIslamicArabesqueTemplate() {
  return wrap([
    makeArtboard("#0d1a2a"),
    // Depth
    makeRect({ width: 900, height: 900, fill: "#102035", stroke: "", opacity: 0.2 }),
    // Arabesque pattern: overlapping circles + arch
    makeCircle({ left: 540, top: 300, radius: 180, stroke: "#d4a843", strokeWidth: 1, opacity: 0.06 }),
    makeCircle({ left: 440, top: 300, radius: 120, stroke: "#d4a843", strokeWidth: 1, opacity: 0.08 }),
    makeCircle({ left: 640, top: 300, radius: 120, stroke: "#d4a843", strokeWidth: 1, opacity: 0.08 }),
    makeCircle({ left: 540, top: 220, radius: 120, stroke: "#d4a843", strokeWidth: 1, opacity: 0.08 }),
    makeCircle({ left: 540, top: 380, radius: 120, stroke: "#d4a843", strokeWidth: 1, opacity: 0.08 }),
    // Central medallion
    ...makeMedallion(540, 300, 40, "#d4a843"),
    // Arch overlay
    makeIslamicArch(540, 350, 350, 320, "#d4a843", 0.15),
    // Frame
    makeFrame(45, "#d4a843", 1, 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.3),
    // Text
    makeText("\u0627\u0644\u0644\u0647 \u0623\u0643\u0628\u0631", {
      top: 510, fontSize: 80, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeText("Allahu Akbar", {
      top: 610, fontSize: 48, fontFamily: "Playfair Display", fill: "#ffffff",
    }),
    makeLine({ top: 670, width: 250, fill: "#d4a843", opacity: 0.3 }),
    makeText("Allah is the Greatest", {
      top: 740, fontSize: 24, fontFamily: "Poppins", fill: "#7a8a9a",
    }),
    makeText("May His greatness be reflected\nin everything you do", {
      top: 830, fontSize: 20, fontFamily: "Poppins", fill: "#5a7090", lineHeight: 1.5,
    }),
    makeIslamicBorder(940, "#d4a843", 0.15),
  ]);
}

// ─── QURANIC VERSE TEMPLATES ───────────────────────────────────────

export function buildQuranVerseElegantTemplate() {
  return wrap([
    makeArtboard("#0a0f1e"),
    makeRect({ width: 1080, height: 1080, fill: "#0d1428", opacity: 0.5 }),
    makeRect({ width: 1000, height: 1000, left: 540, top: 540, fill: "", stroke: "#d4a843", strokeWidth: 1, opacity: 0.15, rx: 8 }),
    ...makeArabesqueCorners(50, "#d4a843", 0.25),
    makeFilledArch(540, 180, 300, 200, "#d4a843", 0.04),
    makeIslamicArch(540, 180, 300, 200, "#d4a843", 0.2),
    ...makeMedallion(540, 180, 35, "#d4a843"),
    makeIslamicBorder(320, "#d4a843", 0.12),
    makeText("سورة الشرح ٩٤:٦", {
      top: 400, fontSize: 18, fontFamily: "Amiri", fill: "#8a7a5a",
    }),
    makeText("فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", {
      top: 490, fontSize: 56, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 580, width: 280, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Verily, with hardship comes ease.\"", {
      top: 640, fontSize: 26, fontFamily: "Playfair Display", fill: "#ffffff", fontStyle: "italic",
    }),
    makeText("Surah Ash-Sharh 94:6", {
      top: 710, fontSize: 18, fontFamily: "Poppins", fill: "#6a7a8a",
    }),
    ...makeCornerStars(80, 6, "#d4a843", 8, 0.12),
    makeIslamicBorder(920, "#d4a843", 0.12),
  ]);
}

export function buildQuranAyatulKursiTemplate() {
  return wrap([
    makeArtboard("#0d1f0d"),
    makeRect({ width: 1080, height: 1080, fill: "#0a2a0a", opacity: 0.3 }),
    makeFilledArch(540, 250, 400, 350, "#2a6a2a", 0.06),
    makeIslamicArch(540, 250, 400, 350, "#4a9a4a", 0.15),
    ...makeArabesqueCorners(45, "#4a9a4a", 0.2),
    makeFrame(40, "#4a9a4a", 1, 0.15),
    ...makeMedallion(540, 140, 40, "#4a9a4a"),
    makeText("سورة البقرة ٢:٢٥٥", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#5a8a5a",
    }),
    makeText("اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ\nالْحَيُّ الْقَيُّومُ", {
      top: 470, fontSize: 50, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 250, fill: "#4a9a4a", opacity: 0.3 }),
    makeText("\"Allah! There is no deity except Him,\nthe Ever-Living, the Sustainer of existence.\"", {
      top: 670, fontSize: 22, fontFamily: "Playfair Display", fill: "#c8d8c8", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Baqarah 2:255 — Ayatul Kursi", {
      top: 770, fontSize: 17, fontFamily: "Poppins", fill: "#5a8a5a",
    }),
    makeCrescentMoon(540, 900, 25, "#4a9a4a", 0.15),
    makeIslamicBorder(950, "#4a9a4a", 0.1),
  ]);
}

export function buildQuranSurahDesignTemplate() {
  return wrap([
    makeArtboard("#faf5e8"),
    makeRect({ width: 1080, height: 1080, fill: "#f0e8d0", opacity: 0.3 }),
    makeFrame(50, "#8a7040", 1, 0.2),
    ...makeArabesqueCorners(55, "#8a7040", 0.2),
    makeIslamicArch(540, 200, 320, 250, "#8a7040", 0.15),
    ...makeMedallion(540, 160, 30, "#8a7040"),
    makeText("سورة البقرة ٢:١٥٢", {
      top: 370, fontSize: 18, fontFamily: "Amiri", fill: "#8a7040",
    }),
    makeText("فَاذْكُرُونِي أَذْكُرْكُمْ", {
      top: 460, fontSize: 60, fontFamily: "Amiri", fill: "#4a3a20",
    }),
    makeLine({ top: 550, width: 260, fill: "#8a7040", opacity: 0.3 }),
    makeText("\"So remember Me; I will remember you.\"", {
      top: 620, fontSize: 26, fontFamily: "Playfair Display", fill: "#5a4a30", fontStyle: "italic",
    }),
    makeText("Surah Al-Baqarah 2:152", {
      top: 690, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a5a",
    }),
    makeStarShape(540, 830, 20, 8, "#8a7040", 0.12),
    makeIslamicBorder(940, "#8a7040", 0.1),
  ]);
}

export function buildQuranFatihaTemplate() {
  return wrap([
    makeArtboard("#0a1a0a"),
    makeRect({ width: 1080, height: 1080, fill: "#0d2a0d", opacity: 0.3 }),
    makeFilledArch(540, 220, 380, 300, "#1a4a1a", 0.06),
    makeIslamicArch(540, 220, 380, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 130, 35, "#d4a843"),
    makeText("سورة الفاتحة ١:١", {
      top: 340, fontSize: 18, fontFamily: "Amiri", fill: "#7a8a5a",
    }),
    makeText("بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", {
      top: 440, fontSize: 52, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 530, width: 300, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"In the name of Allah,\nthe Most Gracious, the Most Merciful.\"", {
      top: 620, fontSize: 24, fontFamily: "Playfair Display", fill: "#c8d8c8", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Fatiha 1:1", {
      top: 730, fontSize: 18, fontFamily: "Poppins", fill: "#5a8a5a",
    }),
    ...makeCornerStars(75, 6, "#d4a843", 8, 0.1),
    makeIslamicBorder(930, "#d4a843", 0.12),
  ]);
}

export function buildQuranIkhlasTemplate() {
  return wrap([
    makeArtboard("#0f0a1e"),
    makeRect({ width: 1080, height: 1080, fill: "#1a0f2e", opacity: 0.3 }),
    makeFilledArch(540, 200, 350, 280, "#3a2a6a", 0.05),
    makeIslamicArch(540, 200, 350, 280, "#b8a0d8", 0.15),
    ...makeArabesqueCorners(50, "#b8a0d8", 0.2),
    makeFrame(45, "#b8a0d8", 1, 0.12),
    ...makeMedallion(540, 150, 30, "#d4a843"),
    makeText("سورة الإخلاص ١١٢:١-٢", {
      top: 360, fontSize: 18, fontFamily: "Amiri", fill: "#8a7aaa",
    }),
    makeText("قُلْ هُوَ اللَّهُ أَحَدٌ\nاللَّهُ الصَّمَدُ", {
      top: 480, fontSize: 52, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 600, width: 250, fill: "#b8a0d8", opacity: 0.3 }),
    makeText("\"Say: He is Allah, the One.\nAllah, the Eternal Refuge.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#d0c8e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Ikhlas 112:1-2", {
      top: 780, fontSize: 18, fontFamily: "Poppins", fill: "#7a6a9a",
    }),
    makeStarShape(540, 890, 18, 8, "#b8a0d8", 0.12),
    makeIslamicBorder(950, "#b8a0d8", 0.1),
  ]);
}

export function buildQuranPatientTemplate() {
  return wrap([
    makeArtboard("#1a1a2e"),
    makeRect({ width: 1080, height: 1080, fill: "#1e1e3a", opacity: 0.3 }),
    makeFilledArch(540, 240, 360, 300, "#2a2a5a", 0.05),
    makeIslamicArch(540, 240, 360, 300, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.12),
    ...makeMedallion(540, 160, 35, "#d4a843"),
    makeText("سورة البقرة ٢:١٥٣", {
      top: 380, fontSize: 18, fontFamily: "Amiri", fill: "#7a7a9a",
    }),
    makeText("إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", {
      top: 480, fontSize: 56, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 560, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Indeed, Allah is with the patient.\"", {
      top: 630, fontSize: 26, fontFamily: "Playfair Display", fill: "#c8c8e8", fontStyle: "italic",
    }),
    makeText("Surah Al-Baqarah 2:153", {
      top: 700, fontSize: 18, fontFamily: "Poppins", fill: "#6a6a8a",
    }),
    makeDomeShape(540, 920, 200, 60, "#d4a843", 0.08),
    makeIslamicBorder(960, "#d4a843", 0.1),
  ]);
}

export function buildQuranEasyTemplate() {
  return wrap([
    makeArtboard("#f8f4e8"),
    makeRect({ width: 1080, height: 1080, fill: "#f0e8d0", opacity: 0.3 }),
    makeFrame(50, "#c8a040", 1, 0.18),
    ...makeArabesqueCorners(55, "#c8a040", 0.18),
    makeIslamicArch(540, 220, 340, 260, "#c8a040", 0.12),
    ...makeMedallion(540, 170, 28, "#c8a040"),
    makeText("سورة القمر ٥٤:١٧", {
      top: 360, fontSize: 18, fontFamily: "Amiri", fill: "#8a7a50",
    }),
    makeText("وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ\nفَهَلْ مِن مُّدَّكِرٍ", {
      top: 480, fontSize: 44, fontFamily: "Amiri", fill: "#4a3a20", lineHeight: 1.4,
    }),
    makeLine({ top: 600, width: 280, fill: "#c8a040", opacity: 0.3 }),
    makeText("\"And We have certainly made the Quran\neasy to remember. So is there anyone\nwho will be mindful?\"", {
      top: 700, fontSize: 22, fontFamily: "Playfair Display", fill: "#5a4a30", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Qamar 54:17", {
      top: 820, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a50",
    }),
    makeIslamicBorder(940, "#c8a040", 0.1),
  ]);
}

export function buildQuranTrustTemplate() {
  return wrap([
    makeArtboard("#0a0a14"),
    makeRect({ width: 1080, height: 1080, fill: "#0d0d1e", opacity: 0.3 }),
    makeFilledArch(540, 200, 380, 300, "#1a1a3a", 0.05),
    makeIslamicArch(540, 200, 380, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 38, "#d4a843"),
    makeText("سورة الطلاق ٦٥:٣", {
      top: 360, fontSize: 18, fontFamily: "Amiri", fill: "#6a6a8a",
    }),
    makeText("وَمَن يَتَوَكَّلْ عَلَى اللَّهِ\nفَهُوَ حَسْبُهُ", {
      top: 480, fontSize: 48, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 600, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"And whoever puts their trust in Allah,\nHe will be enough for them.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#c8c8e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah At-Talaq 65:3", {
      top: 780, fontSize: 18, fontFamily: "Poppins", fill: "#5a5a7a",
    }),
    ...makeCornerStars(80, 6, "#d4a843", 8, 0.1),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildQuranLightVerseTemplate() {
  return wrap([
    makeArtboard("#050510"),
    makeRect({ width: 1080, height: 1080, fill: "#0a0a1e", opacity: 0.4 }),
    makeCircle({ left: 540, top: 300, radius: 200, fill: "#1a1a3a", opacity: 0.08 }),
    makeCircle({ left: 540, top: 300, radius: 150, fill: "#2a2a5a", opacity: 0.06 }),
    makeFilledArch(540, 220, 360, 280, "#1a1a4a", 0.04),
    makeIslamicArch(540, 220, 360, 280, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 150, 35, "#d4a843"),
    makeText("سورة النور ٢٤:٣٥", {
      top: 370, fontSize: 18, fontFamily: "Amiri", fill: "#6a6a8a",
    }),
    makeText("اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ", {
      top: 470, fontSize: 48, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 550, width: 280, fill: "#d4a843", opacity: 0.35 }),
    makeText("\"Allah is the Light of the\nheavens and the earth.\"", {
      top: 640, fontSize: 26, fontFamily: "Playfair Display", fill: "#e0e0ff", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah An-Nur 24:35", {
      top: 740, fontSize: 18, fontFamily: "Poppins", fill: "#5a5a7a",
    }),
    makeStarShape(200, 120, 8, 6, "#d4a843", 0.15),
    makeStarShape(880, 120, 6, 6, "#d4a843", 0.12),
    makeStarShape(150, 960, 5, 6, "#d4a843", 0.1),
    makeStarShape(930, 960, 7, 6, "#d4a843", 0.13),
    makeIslamicBorder(920, "#d4a843", 0.12),
  ]);
}

// ── Hadith Template Builders ────────────────────────────────────────────────

export function buildHadithWisdomTemplate() {
  return wrap([
    makeArtboard("#0f0f0f"),
    makeRect({ width: 1080, height: 1080, fill: "#1a1a1a", opacity: 0.3 }),
    makeFilledArch(540, 220, 380, 300, "#2a2a2a", 0.05),
    makeIslamicArch(540, 220, 380, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("حديث — صحيح مسلم", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#8a8a6a",
    }),
    makeText("أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا\nأَحْسَنُهُمْ خُلُقًا", {
      top: 470, fontSize: 46, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"The most complete of the believers in\nfaith are those with the best character.\"", {
      top: 680, fontSize: 22, fontFamily: "Playfair Display", fill: "#d0d0c8", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih Muslim", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#6a6a5a",
    }),
    makeIslamicBorder(940, "#d4a843", 0.1),
  ]);
}

export function buildHadithGoldenWordsTemplate() {
  return wrap([
    makeArtboard("#1a1408"),
    makeRect({ width: 1080, height: 1080, fill: "#2a2010", opacity: 0.3 }),
    makeFilledArch(540, 210, 360, 290, "#3a2a10", 0.05),
    makeIslamicArch(540, 210, 360, 290, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 32, "#d4a843"),
    makeText("حديث — الترمذي", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#8a7a4a",
    }),
    makeText("تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ\nلَكَ صَدَقَةٌ", {
      top: 470, fontSize: 48, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Your smile in the face of your\nbrother is charity for you.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#e0d0a0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Jami at-Tirmidhi", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a4a",
    }),
    makeCrescentMoon(540, 880, 22, "#d4a843", 0.12),
    makeIslamicBorder(940, "#d4a843", 0.1),
  ]);
}

export function buildHadithIntentionsTemplate() {
  return wrap([
    makeArtboard("#0a0f1e"),
    makeRect({ width: 1080, height: 1080, fill: "#0d1428", opacity: 0.3 }),
    makeFilledArch(540, 220, 370, 300, "#1a2a4a", 0.05),
    makeIslamicArch(540, 220, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("حديث — صحيح البخاري", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a7a9a",
    }),
    makeText("إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ", {
      top: 460, fontSize: 56, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 550, width: 280, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Actions are judged by intentions,\nand every person will get what\nthey intended.\"", {
      top: 660, fontSize: 22, fontFamily: "Playfair Display", fill: "#c8d0e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih al-Bukhari", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#5a6a8a",
    }),
    ...makeCornerStars(80, 6, "#d4a843", 8, 0.1),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildHadithStrengthTemplate() {
  return wrap([
    makeArtboard("#1a0a0a"),
    makeRect({ width: 1080, height: 1080, fill: "#2a1010", opacity: 0.3 }),
    makeFilledArch(540, 220, 360, 290, "#3a1a1a", 0.05),
    makeIslamicArch(540, 220, 360, 290, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 150, 32, "#d4a843"),
    makeText("حديث — صحيح البخاري", {
      top: 360, fontSize: 18, fontFamily: "Amiri", fill: "#9a6a6a",
    }),
    makeText("لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ\nإِنَّمَا الشَّدِيدُ الَّذِي\nيَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ", {
      top: 500, fontSize: 38, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 640, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"The strong man is not the one who\novercomes others, but the one who\ncontrols himself when angry.\"", {
      top: 740, fontSize: 20, fontFamily: "Playfair Display", fill: "#d0c0c0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih al-Bukhari", {
      top: 850, fontSize: 18, fontFamily: "Poppins", fill: "#8a5a5a",
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

export function buildHadithBrotherhoodTemplate() {
  return wrap([
    makeArtboard("#0d2137"),
    makeRect({ width: 1080, height: 1080, fill: "#102a45", opacity: 0.3 }),
    makeFilledArch(540, 210, 370, 300, "#1a3a5a", 0.05),
    makeIslamicArch(540, 210, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 130, 35, "#d4a843"),
    makeText("حديث — صحيح البخاري", {
      top: 340, fontSize: 18, fontFamily: "Amiri", fill: "#6a8aaa",
    }),
    makeText("لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى\nيُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", {
      top: 470, fontSize: 42, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 600, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"None of you truly believes until he\nloves for his brother what he loves\nfor himself.\"", {
      top: 700, fontSize: 22, fontFamily: "Playfair Display", fill: "#c0d0e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih al-Bukhari & Muslim", {
      top: 810, fontSize: 18, fontFamily: "Poppins", fill: "#5a7a9a",
    }),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildHadithBenefitTemplate() {
  return wrap([
    makeArtboard("#0a2210"),
    makeRect({ width: 1080, height: 1080, fill: "#0d2a14", opacity: 0.3 }),
    makeFilledArch(540, 220, 360, 290, "#1a4a2a", 0.05),
    makeIslamicArch(540, 220, 360, 290, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 32, "#d4a843"),
    makeText("حديث — الطبراني", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#5a8a5a",
    }),
    makeText("خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ", {
      top: 460, fontSize: 52, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 550, width: 280, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"The best of people are those\nmost beneficial to people.\"", {
      top: 640, fontSize: 24, fontFamily: "Playfair Display", fill: "#c0d8c0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("al-Mu'jam al-Awsat — al-Tabarani", {
      top: 740, fontSize: 17, fontFamily: "Poppins", fill: "#5a8a5a",
    }),
    makeStarShape(540, 860, 20, 8, "#d4a843", 0.12),
    makeIslamicBorder(940, "#d4a843", 0.1),
  ]);
}

export function buildHadithKindnessTemplate() {
  return wrap([
    makeArtboard("#f5f0e8"),
    makeRect({ width: 1080, height: 1080, fill: "#ece4d0", opacity: 0.3 }),
    makeFrame(50, "#8a7040", 1, 0.2),
    ...makeArabesqueCorners(55, "#8a7040", 0.18),
    makeIslamicArch(540, 210, 340, 260, "#8a7040", 0.12),
    ...makeMedallion(540, 160, 28, "#8a7040"),
    makeText("حديث — صحيح مسلم", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#8a7040",
    }),
    makeText("إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ\nإِلَّا زَانَهُ", {
      top: 470, fontSize: 44, fontFamily: "Amiri", fill: "#4a3a20", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 260, fill: "#8a7040", opacity: 0.3 }),
    makeText("\"Kindness is not found in anything\nexcept that it beautifies it.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#5a4a30", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih Muslim", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a50",
    }),
    makeIslamicBorder(940, "#8a7040", 0.1),
  ]);
}

export function buildHadithDoubtTemplate() {
  return wrap([
    makeArtboard("#111111"),
    makeRect({ width: 1080, height: 1080, fill: "#1a1a1a", opacity: 0.3 }),
    makeFrame(45, "#d4a843", 1, 0.15),
    ...makeArabesqueCorners(50, "#d4a843", 0.2),
    ...makeMedallion(540, 150, 30, "#d4a843"),
    makeText("حديث — الترمذي", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#7a7a7a",
    }),
    makeText("دَعْ مَا يَرِيبُكَ\nإِلَى مَا لَا يَرِيبُكَ", {
      top: 470, fontSize: 48, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 300, fill: "#d4a843", opacity: 0.25 }),
    makeText("\"Leave that which makes you doubt\nfor that which does not make you doubt.\"", {
      top: 680, fontSize: 22, fontFamily: "Playfair Display", fill: "#c0c0c0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Jami at-Tirmidhi", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#6a6a6a",
    }),
    makeDiamond(540, 870, 16, "#d4a843", 0.15),
    makeIslamicBorder(940, "#d4a843", 0.1),
  ]);
}

export function buildHadithSmileTemplate() {
  return wrap([
    makeArtboard("#0a1a2a"),
    makeRect({ width: 1080, height: 1080, fill: "#0d2035", opacity: 0.3 }),
    makeFilledArch(540, 220, 370, 300, "#1a3050", 0.05),
    makeIslamicArch(540, 220, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("حديث — الترمذي", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a8aaa",
    }),
    makeText("تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ\nصَدَقَةٌ", {
      top: 470, fontSize: 50, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Your smile for your brother\nis an act of charity.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#c0d0e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Jami at-Tirmidhi", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#5a7a9a",
    }),
    ...makeCornerStars(80, 6, "#d4a843", 8, 0.1),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildHadithAppearanceTemplate() {
  return wrap([
    makeArtboard("#0f0f0f"),
    makeRect({ width: 1080, height: 1080, fill: "#181818", opacity: 0.3 }),
    makeFilledArch(540, 200, 380, 310, "#2a2a2a", 0.04),
    makeIslamicArch(540, 200, 380, 310, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 130, 35, "#d4a843"),
    makeText("حديث — صحيح مسلم", {
      top: 340, fontSize: 18, fontFamily: "Amiri", fill: "#7a7a6a",
    }),
    makeText("إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى\nصُوَرِكُمْ وَأَمْوَالِكُمْ\nوَلَكِنْ يَنْظُرُ إِلَى\nقُلُوبِكُمْ وَأَعْمَالِكُمْ", {
      top: 510, fontSize: 36, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.35,
    }),
    makeLine({ top: 680, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Allah does not look at your appearance\nor wealth, but rather He looks at\nyour hearts and deeds.\"", {
      top: 770, fontSize: 20, fontFamily: "Playfair Display", fill: "#c8c8c0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih Muslim", {
      top: 870, fontSize: 18, fontFamily: "Poppins", fill: "#6a6a5a",
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

// ── Dua Template Builders ───────────────────────────────────────────────────

export function buildMinimalDuaTemplate() {
  return wrap([
    makeArtboard("#faf8f5"),
    makeRect({ width: 1080, height: 1080, fill: "#f0ece5", opacity: 0.3 }),
    makeFrame(50, "#c8a050", 1, 0.18),
    ...makeArabesqueCorners(55, "#c8a050", 0.15),
    ...makeMedallion(540, 160, 28, "#c8a050"),
    makeText("بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", {
      top: 400, fontSize: 58, fontFamily: "Amiri", fill: "#4a3a20",
    }),
    makeLine({ top: 490, width: 300, fill: "#c8a050", opacity: 0.25 }),
    makeText("\"In the name of Allah,\nthe Most Gracious, the Most Merciful.\"", {
      top: 580, fontSize: 24, fontFamily: "Playfair Display", fill: "#5a4a30", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeLine({ top: 670, width: 200, fill: "#c8a050", opacity: 0.15 }),
    makeText("Bismillah", {
      top: 730, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a50",
    }),
    makeIslamicBorder(940, "#c8a050", 0.08),
  ]);
}

export function buildDuaMorningLightTemplate() {
  return wrap([
    makeArtboard("#f8f4e8"),
    makeRect({ width: 1080, height: 1080, fill: "#f0e8d0", opacity: 0.3 }),
    makeFrame(48, "#c8a040", 1, 0.18),
    ...makeArabesqueCorners(53, "#c8a040", 0.18),
    makeIslamicArch(540, 200, 340, 260, "#c8a040", 0.12),
    ...makeMedallion(540, 155, 28, "#c8a040"),
    makeText("دعاء — ربنا", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#8a7a40",
    }),
    makeText("رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً\nوَفِي الْآخِرَةِ حَسَنَةً\nوَقِنَا عَذَابَ النَّارِ", {
      top: 490, fontSize: 40, fontFamily: "Amiri", fill: "#4a3a20", lineHeight: 1.4,
    }),
    makeLine({ top: 640, width: 260, fill: "#c8a040", opacity: 0.3 }),
    makeText("\"Our Lord, give us good in this world\nand good in the Hereafter, and protect\nus from the torment of the Fire.\"", {
      top: 740, fontSize: 20, fontFamily: "Playfair Display", fill: "#5a4a30", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Baqarah 2:201", {
      top: 850, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a50",
    }),
    makeIslamicBorder(940, "#c8a040", 0.1),
  ]);
}

export function buildDuaSerenityTemplate() {
  return wrap([
    makeArtboard("#0a1a2a"),
    makeRect({ width: 1080, height: 1080, fill: "#0d2035", opacity: 0.3 }),
    makeFilledArch(540, 220, 370, 300, "#1a3050", 0.05),
    makeIslamicArch(540, 220, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("دعاء موسى عليه السلام", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a8aaa",
    }),
    makeText("رَبِّ اشْرَحْ لِي صَدْرِي\nوَيَسِّرْ لِي أَمْرِي", {
      top: 470, fontSize: 46, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"My Lord, expand my chest for me\nand ease my task for me.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#c0d0e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Taha 20:25-26", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#5a7a9a",
    }),
    ...makeCornerStars(80, 6, "#d4a843", 8, 0.1),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildDuaPrayerTemplate() {
  return wrap([
    makeArtboard("#0a0a14"),
    makeRect({ width: 1080, height: 1080, fill: "#0d0d1e", opacity: 0.3 }),
    makeFilledArch(540, 210, 360, 290, "#1a1a3a", 0.05),
    makeIslamicArch(540, 210, 360, 290, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 32, "#d4a843"),
    makeText("دعاء — سيد الاستغفار", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a6a8a",
    }),
    makeText("اللَّهُمَّ أَنْتَ رَبِّي\nلَا إِلَٰهَ إِلَّا أَنْتَ\nخَلَقْتَنِي وَأَنَا عَبْدُكَ", {
      top: 490, fontSize: 40, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.35,
    }),
    makeLine({ top: 640, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"O Allah, You are my Lord.\nThere is no god but You.\nYou created me and I am Your servant.\"", {
      top: 740, fontSize: 20, fontFamily: "Playfair Display", fill: "#c8c8e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih al-Bukhari — Sayyid al-Istighfar", {
      top: 860, fontSize: 16, fontFamily: "Poppins", fill: "#5a5a7a",
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

export function buildDuaGoodWorldTemplate() {
  return wrap([
    makeArtboard("#0a2818"),
    makeRect({ width: 1080, height: 1080, fill: "#0d3020", opacity: 0.3 }),
    makeFilledArch(540, 220, 370, 300, "#1a4a2a", 0.05),
    makeIslamicArch(540, 220, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("دعاء — سورة البقرة ٢:٢٠١", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#5a8a5a",
    }),
    makeText("رَبَّنَا آتِنَا فِي الدُّنْيَا\nحَسَنَةً وَفِي الْآخِرَةِ\nحَسَنَةً وَقِنَا عَذَابَ النَّارِ", {
      top: 490, fontSize: 40, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 650, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Our Lord, give us good in this world\nand good in the Hereafter, and save us\nfrom the punishment of the Fire.\"", {
      top: 750, fontSize: 20, fontFamily: "Playfair Display", fill: "#c0d8c0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Baqarah 2:201", {
      top: 860, fontSize: 18, fontFamily: "Poppins", fill: "#5a8a5a",
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

export function buildDuaKnowledgeTemplate() {
  return wrap([
    makeArtboard("#0a0a2a"),
    makeRect({ width: 1080, height: 1080, fill: "#0d0d35", opacity: 0.3 }),
    makeFilledArch(540, 220, 360, 290, "#1a1a5a", 0.05),
    makeIslamicArch(540, 220, 360, 290, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("دعاء — سورة طه ٢٠:١١٤", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a6aaa",
    }),
    makeText("رَّبِّ زِدْنِي عِلْمًا", {
      top: 470, fontSize: 64, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 560, width: 280, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"My Lord, increase me in knowledge.\"", {
      top: 640, fontSize: 26, fontFamily: "Playfair Display", fill: "#c8c8e8", fontStyle: "italic",
    }),
    makeText("Surah Taha 20:114", {
      top: 720, fontSize: 18, fontFamily: "Poppins", fill: "#5a5a8a",
    }),
    makeDomeShape(540, 880, 200, 60, "#d4a843", 0.08),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildDuaHeartTemplate() {
  return wrap([
    makeArtboard("#0f0a05"),
    makeRect({ width: 1080, height: 1080, fill: "#1a1208", opacity: 0.3 }),
    makeFilledArch(540, 210, 370, 300, "#2a1a0a", 0.05),
    makeIslamicArch(540, 210, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 130, 35, "#d4a843"),
    makeText("دعاء — سورة آل عمران ٣:٨", {
      top: 340, fontSize: 18, fontFamily: "Amiri", fill: "#8a7a5a",
    }),
    makeText("رَبَّنَا لَا تُزِغْ قُلُوبَنَا\nبَعْدَ إِذْ هَدَيْتَنَا\nوَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً", {
      top: 480, fontSize: 38, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 640, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"Our Lord, do not let our hearts\ndeviate after You have guided us,\nand grant us mercy from You.\"", {
      top: 740, fontSize: 20, fontFamily: "Playfair Display", fill: "#d0c8a8", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Al-Imran 3:8", {
      top: 860, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a5a",
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

export function buildDuaAnxietyTemplate() {
  return wrap([
    makeArtboard("#0d1f2d"),
    makeRect({ width: 1080, height: 1080, fill: "#102838", opacity: 0.3 }),
    makeFrame(45, "#d4a843", 1, 0.15),
    ...makeArabesqueCorners(50, "#d4a843", 0.2),
    ...makeMedallion(540, 150, 30, "#d4a843"),
    makeText("دعاء النبي ﷺ", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a8a9a",
    }),
    makeText("اللَّهُمَّ إِنِّي أَعُوذُ بِكَ\nمِنَ الْهَمِّ وَالْحَزَنِ", {
      top: 470, fontSize: 46, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 590, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"O Allah, I seek refuge in You\nfrom anxiety and sorrow.\"", {
      top: 680, fontSize: 24, fontFamily: "Playfair Display", fill: "#c0d0d8", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Sahih al-Bukhari", {
      top: 770, fontSize: 18, fontFamily: "Poppins", fill: "#5a7a8a",
    }),
    makeCrescentMoon(540, 880, 20, "#d4a843", 0.12),
    makeIslamicBorder(940, "#d4a843", 0.1),
  ]);
}

export function buildDuaPrayerEstablishTemplate() {
  return wrap([
    makeArtboard("#0a200a"),
    makeRect({ width: 1080, height: 1080, fill: "#0d280d", opacity: 0.3 }),
    makeFilledArch(540, 220, 360, 290, "#1a4a1a", 0.05),
    makeIslamicArch(540, 220, 360, 290, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 32, "#d4a843"),
    makeText("دعاء إبراهيم عليه السلام", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#5a8a5a",
    }),
    makeText("رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ\nوَمِن ذُرِّيَّتِي\nرَبَّنَا وَتَقَبَّلْ دُعَاءِ", {
      top: 490, fontSize: 38, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 650, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"My Lord, make me an establisher\nof prayer, and from my descendants.\nOur Lord, accept my supplication.\"", {
      top: 750, fontSize: 20, fontFamily: "Playfair Display", fill: "#c0d8c0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Ibrahim 14:40", {
      top: 870, fontSize: 18, fontFamily: "Poppins", fill: "#5a8a5a",
    }),
    makeIslamicBorder(950, "#d4a843", 0.1),
  ]);
}

export function buildDuaProtectionTemplate() {
  return wrap([
    makeArtboard("#0a0a1e"),
    makeRect({ width: 1080, height: 1080, fill: "#0d0d28", opacity: 0.3 }),
    makeFilledArch(540, 220, 370, 300, "#1a1a4a", 0.05),
    makeIslamicArch(540, 220, 370, 300, "#d4a843", 0.2),
    ...makeArabesqueCorners(45, "#d4a843", 0.25),
    makeFrame(40, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 140, 35, "#d4a843"),
    makeText("دعاء الصباح والمساء", {
      top: 350, fontSize: 18, fontFamily: "Amiri", fill: "#6a6a9a",
    }),
    makeText("بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ\nمَعَ اسْمِهِ شَيْءٌ فِي\nالْأَرْضِ وَلَا فِي السَّمَاءِ", {
      top: 490, fontSize: 38, fontFamily: "Amiri", fill: "#d4a843", lineHeight: 1.4,
    }),
    makeLine({ top: 650, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"In the name of Allah, with whose name\nnothing on earth or in heaven can\ncause harm.\"", {
      top: 750, fontSize: 20, fontFamily: "Playfair Display", fill: "#c8c8e0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Abu Dawud & Tirmidhi", {
      top: 860, fontSize: 18, fontFamily: "Poppins", fill: "#5a5a8a",
    }),
    ...makeCornerStars(80, 6, "#d4a843", 8, 0.1),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

export function buildQuranGratitudeTemplate() {
  return wrap([
    makeArtboard("#1a0f08"),
    makeRect({ width: 1080, height: 1080, fill: "#2a1a0a", opacity: 0.3 }),
    makeFilledArch(540, 210, 340, 270, "#3a2a10", 0.05),
    makeIslamicArch(540, 210, 340, 270, "#d4a843", 0.18),
    ...makeArabesqueCorners(48, "#d4a843", 0.22),
    makeFrame(42, "#d4a843", 1, 0.15),
    ...makeMedallion(540, 150, 32, "#d4a843"),
    makeText("سورة إبراهيم ١٤:٧", {
      top: 360, fontSize: 18, fontFamily: "Amiri", fill: "#8a7a5a",
    }),
    makeText("لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", {
      top: 460, fontSize: 54, fontFamily: "Amiri", fill: "#d4a843",
    }),
    makeLine({ top: 550, width: 260, fill: "#d4a843", opacity: 0.3 }),
    makeText("\"If you are grateful,\nI will surely increase you.\"", {
      top: 640, fontSize: 26, fontFamily: "Playfair Display", fill: "#e0d0b0", fontStyle: "italic", lineHeight: 1.4,
    }),
    makeText("Surah Ibrahim 14:7", {
      top: 740, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a5a",
    }),
    makeCrescentMoon(540, 870, 22, "#d4a843", 0.15),
    makeIslamicBorder(940, "#d4a843", 0.12),
  ]);
}

// ── Illustration-featured templates ────────────────────────────────────

export function buildEidMosqueIllustrationTemplate() {
  return wrap([
    makeArtboard("#0a1128"),
    makeRect({ width: 1080, height: 540, top: 270, fill: "#0f1a3a", stroke: "", opacity: 0.5 }),
    makeRect({ width: 1080, height: 200, top: 950, fill: "#060d20", stroke: "", opacity: 0.4 }),
    ...makeStarField(22, "#ffffff"),
    makeFrame(35, "#d4a843", 2, 0.25),
    makeFrame(50, "#d4a843", 1, 0.1),
    ...makeCornerStars(35, 10, "#d4a843", 8, 0.4),
    makeCrescentMoon(540, 140, 45, "#d4a843", 0.6),
    makeText("EID", {
      top: 340, fontSize: 130, fontFamily: "Playfair Display", fill: "#d4a843",
      fontWeight: "bold", charSpacing: 500,
    }),
    makeText("MUBARAK", {
      top: 460, fontSize: 50, fontFamily: "Poppins", fill: "#ffffff",
      fontWeight: "300", charSpacing: 600,
    }),
    makeLine({ top: 530, width: 350, fill: "#d4a843", opacity: 0.4 }),
    makeText("May the blessings of Allah\nfill your life with joy and peace", {
      top: 610, fontSize: 22, fontFamily: "Poppins", fill: "#7a8aaa", lineHeight: 1.5,
    }),
    makeIslamicBorder(720, "#d4a843", 0.15),
  ]);
}

export function buildRamadanLanternIllustrationTemplate() {
  return wrap([
    makeArtboard("#0d0a1f"),
    makeRect({ width: 1080, height: 1080, fill: "#120f28", stroke: "", opacity: 0.4 }),
    ...makeStarField(30, "#ffffff"),
    makeFrame(30, "#d4a843", 1.5, 0.2),
    ...makeArabesqueCorners(30, "#d4a843", 0.25),
    makeText("RAMADAN", {
      top: 350, fontSize: 80, fontFamily: "Playfair Display", fill: "#d4a843",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeText("KAREEM", {
      top: 440, fontSize: 55, fontFamily: "Poppins", fill: "#ffffff",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 510, width: 300, fill: "#d4a843", opacity: 0.5 }),
    makeStarShape(540, 510, 6, 8, "#d4a843", 0.5),
    makeText("May this holy month illuminate\nyour heart with faith and devotion", {
      top: 590, fontSize: 22, fontFamily: "Poppins", fill: "#9a8aaa", lineHeight: 1.5,
    }),
    makeIslamicBorder(700, "#d4a843", 0.12),
    ...makeHorizontalDots(750, 7, 24, "#d4a843", 0.25),
  ]);
}

export function buildJummaDesertIllustrationTemplate() {
  return wrap([
    makeArtboard("#1a1008"),
    makeRect({ width: 1080, height: 400, top: 800, fill: "#2a1a08", stroke: "", opacity: 0.3 }),
    makeFrame(40, "#c8a050", 1.5, 0.2),
    ...makeCornerDiamonds(40, 12, "#c8a050"),
    makeCrescentMoon(540, 150, 50, "#c8a050", 0.5),
    makeStarShape(440, 130, 6, 6, "#c8a050", 0.3),
    makeStarShape(640, 120, 5, 6, "#c8a050", 0.25),
    makeText("JUMMA", {
      top: 360, fontSize: 90, fontFamily: "Playfair Display", fill: "#c8a050",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeText("MUBARAK", {
      top: 460, fontSize: 45, fontFamily: "Poppins", fill: "#e0d0b0",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 530, width: 280, fill: "#c8a050", opacity: 0.4 }),
    makeText("May this blessed Friday bring\npeace and serenity to your soul", {
      top: 610, fontSize: 22, fontFamily: "Poppins", fill: "#9a8a6a", lineHeight: 1.5,
    }),
    makeIslamicBorder(730, "#c8a050", 0.15),
  ]);
}

export function buildBismillahArtIllustrationTemplate() {
  return wrap([
    makeArtboard("#0a1a0f"),
    makeRect({ width: 900, height: 1080, fill: "#0f2518", stroke: "", opacity: 0.3 }),
    makeFrame(35, "#50b878", 2, 0.25),
    makeFrame(50, "#50b878", 1, 0.1),
    ...makeMedallion(540, 200, 50, "#50b878"),
    makeIslamicArch(540, 320, 400, 350, "#50b878", 0.15),
    makeText("بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", {
      top: 430, fontSize: 42, fontFamily: "Amiri", fill: "#50b878",
    }),
    makeLine({ top: 510, width: 350, fill: "#50b878", opacity: 0.4 }),
    makeText("In the name of Allah,\nthe Most Gracious, the Most Merciful", {
      top: 590, fontSize: 24, fontFamily: "Playfair Display", fill: "#a0d8b0",
      fontStyle: "italic", lineHeight: 1.5,
    }),
    ...makeArabesqueCorners(35, "#50b878", 0.2),
    makeIslamicBorder(750, "#50b878", 0.12),
    ...makeHorizontalDots(800, 5, 28, "#50b878", 0.25),
  ]);
}

export function buildAdhaArabesqueIllustrationTemplate() {
  return wrap([
    makeArtboard("#1a0a10"),
    makeRect({ width: 1080, height: 500, top: 300, fill: "#2a1020", stroke: "", opacity: 0.4 }),
    makeFrame(30, "#c8507a", 2, 0.2),
    makeFrame(45, "#c8507a", 1, 0.1),
    ...makeCornerStars(30, 12, "#c8507a", 8, 0.35),
    makeIslamicArch(540, 280, 450, 380, "#c8507a", 0.12),
    makeText("EID AL-ADHA", {
      top: 380, fontSize: 70, fontFamily: "Playfair Display", fill: "#c8507a",
      fontWeight: "bold", charSpacing: 250,
    }),
    makeText("MUBARAK", {
      top: 470, fontSize: 45, fontFamily: "Poppins", fill: "#ffffff",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 540, width: 320, fill: "#c8507a", opacity: 0.4 }),
    makeStarShape(540, 540, 5, 8, "#c8507a", 0.5),
    makeText("May Allah accept your sacrifice\nand shower you with His blessings", {
      top: 630, fontSize: 22, fontFamily: "Poppins", fill: "#aa8090", lineHeight: 1.5,
    }),
    makeIslamicBorder(770, "#c8507a", 0.15),
    ...makeHorizontalDots(820, 5, 30, "#c8507a", 0.25),
  ]);
}

export function buildRamadanMoonSceneTemplate() {
  return wrap([
    makeArtboard("#050d22"),
    makeRect({ width: 1080, height: 1080, fill: "#0a1535", stroke: "", opacity: 0.3 }),
    ...makeStarField(25, "#ffffff"),
    makeCrescentMoon(540, 180, 80, "#d4a843", 0.8),
    makeCircle({ left: 530, top: 185, radius: 100, fill: "#d4a843", stroke: "", opacity: 0.03 }),
    makeFrame(40, "#d4a843", 1.5, 0.15),
    ...makeCornerDiamonds(40, 10, "#d4a843"),
    makeText("RAMADAN", {
      top: 420, fontSize: 85, fontFamily: "Playfair Display", fill: "#d4a843",
      fontWeight: "bold", charSpacing: 300,
    }),
    makeText("MUBARAK", {
      top: 520, fontSize: 50, fontFamily: "Poppins", fill: "#ffffff",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 590, width: 250, fill: "#d4a843", opacity: 0.5 }),
    makeText("Wishing you a month of\nblessings, forgiveness and guidance", {
      top: 670, fontSize: 22, fontFamily: "Poppins", fill: "#7a8aaa", lineHeight: 1.5,
    }),
    makeDomeShape(540, 950, 700, 100, "#0a1535", 0.5),
    makeIslamicBorder(800, "#d4a843", 0.1),
  ]);
}

export function buildIslamicMandalaIllustrationTemplate() {
  return wrap([
    makeArtboard("#0a1a1a"),
    makeRect({ width: 1080, height: 1080, fill: "#0f2828", stroke: "", opacity: 0.3 }),
    makeFrame(35, "#40b0a0", 2, 0.2),
    makeFrame(50, "#40b0a0", 1, 0.08),
    ...makeArabesqueCorners(35, "#40b0a0", 0.2),
    makeCircle({ left: 540, top: 540, radius: 300, fill: "", stroke: "#40b0a0", strokeWidth: 1, opacity: 0.06 }),
    makeCircle({ left: 540, top: 540, radius: 200, fill: "", stroke: "#40b0a0", strokeWidth: 1, opacity: 0.08 }),
    makeText("ISLAMIC", {
      top: 370, fontSize: 70, fontFamily: "Playfair Display", fill: "#40b0a0",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeText("BLESSINGS", {
      top: 460, fontSize: 45, fontFamily: "Poppins", fill: "#ffffff",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 530, width: 300, fill: "#40b0a0", opacity: 0.4 }),
    makeText("May Allah's infinite mercy\nand grace be upon you always", {
      top: 610, fontSize: 22, fontFamily: "Poppins", fill: "#6aaa9a", lineHeight: 1.5,
    }),
    ...makeCornerStars(50, 8, "#40b0a0", 6, 0.25),
    makeIslamicBorder(750, "#40b0a0", 0.12),
  ]);
}

export function buildJummaOasisIllustrationTemplate() {
  return wrap([
    makeArtboard("#1a1408"),
    makeRect({ width: 1080, height: 350, top: 850, fill: "#2a2010", stroke: "", opacity: 0.3 }),
    makeFrame(38, "#d4a843", 1.5, 0.2),
    ...makeCornerDots(38, 5, "#d4a843"),
    makeCrescentMoon(540, 130, 40, "#d4a843", 0.5),
    makeStarShape(460, 110, 6, 6, "#d4a843", 0.3),
    makeStarShape(620, 100, 5, 6, "#d4a843", 0.25),
    ...makeMedallion(540, 250, 35, "#d4a843"),
    makeText("JUMMA", {
      top: 400, fontSize: 85, fontFamily: "Playfair Display", fill: "#d4a843",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeText("MUBARAK", {
      top: 500, fontSize: 42, fontFamily: "Poppins", fill: "#e0d0b0",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 570, width: 280, fill: "#d4a843", opacity: 0.4 }),
    makeText("The best day on which the sun\nhas risen is Friday", {
      top: 650, fontSize: 22, fontFamily: "Poppins", fill: "#9a8a6a",
      fontStyle: "italic", lineHeight: 1.5,
    }),
    makeText("— Prophet Muhammad ﷺ", {
      top: 730, fontSize: 16, fontFamily: "Poppins", fill: "#7a7050",
    }),
    makeIslamicBorder(820, "#d4a843", 0.12),
  ]);
}

// ── NEW: Arabian/Mamluk Themed Templates ─────────────────────────────────────

export function buildArabianNightEidTemplate() {
  return wrap([
    makeArtboard("#070d1a"),
    makeRect({ width: 1080, height: 1080, fill: "#0a1428", stroke: "", opacity: 0.5 }),
    makeFrame(30, "#c8a84e", 2, 0.25),
    makeFrame(45, "#c8a84e", 1, 0.1),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    makeCrescentMoon(540, 200, 70, "#c8a84e", 0.4),
    ...makeStarField(25, "#c8a84e", { x1: 80, x2: 1000, y1: 60, y2: 350 }),
    makeText("عيد مبارك", {
      top: 400, fontSize: 90, fontFamily: "Amiri", fill: "#c8a84e",
      fontWeight: "bold",
    }),
    makeText("EID MUBARAK", {
      top: 510, fontSize: 55, fontFamily: "Playfair Display", fill: "#e8d5a0",
      fontWeight: "bold", charSpacing: 300,
    }),
    makeLine({ top: 580, width: 350, fill: "#c8a84e", opacity: 0.3 }),
    ...makeHorizontalDots(585, 7, 25, "#c8a84e", 0.3),
    makeText("May the blessings of Allah\nfill your life with joy and peace", {
      top: 660, fontSize: 24, fontFamily: "Poppins", fill: "#8a9ab0",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeIslamicBorder(800, "#c8a84e", 0.1),
    ...makeCornerStars(45, 8, "#c8a84e", 5, 0.2),
  ]);
}

export function buildMamlukRamadanTemplate() {
  return wrap([
    makeArtboard("#0d1a0d"),
    makeRect({ width: 1080, height: 1080, fill: "#0a200a", stroke: "", opacity: 0.3 }),
    makeFrame(32, "#c8a84e", 2, 0.2),
    makeFrame(48, "#1a6b4a", 1.5, 0.15),
    ...makeArabesqueCorners(32, "#c8a84e", 0.2),
    makeFilledArch(540, 180, 400, 300, "#1a6b4a", 0.08),
    makeIslamicArch(540, 180, 380, 280, "#c8a84e", 0.3),
    ...makeMedallion(540, 320, 50, "#c8a84e"),
    makeText("رمضان كريم", {
      top: 450, fontSize: 85, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("RAMADAN KAREEM", {
      top: 560, fontSize: 40, fontFamily: "Playfair Display", fill: "#1a6b4a",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeLine({ top: 620, width: 300, fill: "#c8a84e", opacity: 0.35 }),
    makeText("Welcome the holy month\nwith a heart full of gratitude", {
      top: 700, fontSize: 22, fontFamily: "Poppins", fill: "#6a9a6a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeStarField(12, "#c8a84e", { x1: 80, x2: 1000, y1: 60, y2: 200 }),
    ...makeCornerDots(48, 5, "#c8a84e"),
    makeIslamicBorder(850, "#c8a84e", 0.1),
  ]);
}

export function buildEmeraldMosqueEidTemplate() {
  return wrap([
    makeArtboard("#0a1a12"),
    makeFrame(35, "#c8a84e", 2, 0.2),
    makeFrame(50, "#c8a84e", 1, 0.08),
    ...makeArabesqueCorners(35, "#c8a84e", 0.2),
    makeFilledArch(540, 200, 500, 350, "#1a6b4a", 0.06),
    makeIslamicArch(540, 200, 480, 330, "#c8a84e", 0.25),
    makeText("EID", {
      top: 350, fontSize: 120, fontFamily: "Playfair Display", fill: "#c8a84e",
      fontWeight: "bold", charSpacing: 500,
    }),
    makeText("MUBARAK", {
      top: 480, fontSize: 50, fontFamily: "Poppins", fill: "#e0d5b0",
      fontWeight: "300", charSpacing: 600,
    }),
    makeLine({ top: 540, width: 250, fill: "#c8a84e", opacity: 0.3 }),
    makeCrescentMoon(540, 640, 35, "#c8a84e", 0.4),
    makeText("Wishing you and your family\na blessed celebration", {
      top: 740, fontSize: 22, fontFamily: "Poppins", fill: "#7aaa7a",
      lineHeight: 1.5,
    }),
    ...makeCornerStars(50, 8, "#c8a84e", 6, 0.2),
    makeIslamicBorder(880, "#c8a84e", 0.1),
  ]);
}

export function buildGoldArabesqueJummaTemplate() {
  return wrap([
    makeArtboard("#0a0a0a"),
    makeRect({ width: 1080, height: 1080, fill: "#111111", stroke: "", opacity: 0.3 }),
    makeFrame(30, "#c8a84e", 2.5, 0.3),
    makeFrame(48, "#c8a84e", 1, 0.12),
    ...makeArabesqueCorners(30, "#c8a84e", 0.25),
    makeCircle({ radius: 250, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.06 }),
    makeCircle({ radius: 200, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.08 }),
    makeCircle({ radius: 150, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.1 }),
    makeText("جمعة مباركة", {
      top: 380, fontSize: 80, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("JUMMA MUBARAK", {
      top: 490, fontSize: 45, fontFamily: "Playfair Display", fill: "#ffffff",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeLine({ top: 550, width: 300, fill: "#c8a84e", opacity: 0.4 }),
    makeText("Send your blessings upon\nthe Prophet ﷺ on this blessed day", {
      top: 630, fontSize: 22, fontFamily: "Poppins", fill: "#8a8060",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerDiamonds(30, 14, "#c8a84e"),
    makeIslamicBorder(800, "#c8a84e", 0.12),
  ]);
}

export function buildDesertSunriseEidAdhaTemplate() {
  return wrap([
    makeArtboard("#1a1008"),
    makeRect({ width: 1080, height: 400, top: 850, fill: "#2a1810", stroke: "", opacity: 0.4 }),
    makeFrame(35, "#c8a84e", 1.5, 0.2),
    ...makeArabesqueCorners(35, "#c8a84e", 0.15),
    makeCircle({ top: 180, radius: 100, fill: "#c8a84e", stroke: "", opacity: 0.04 }),
    makeCrescentMoon(540, 180, 50, "#c8a84e", 0.35),
    makeText("عيد الأضحى", {
      top: 370, fontSize: 80, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("EID UL-ADHA", {
      top: 470, fontSize: 50, fontFamily: "Playfair Display", fill: "#e0c880",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeLine({ top: 540, width: 280, fill: "#c8a84e", opacity: 0.35 }),
    makeText("May the spirit of sacrifice\nbring you closer to Allah", {
      top: 620, fontSize: 22, fontFamily: "Poppins", fill: "#9a8a6a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerStars(50, 8, "#c8a84e", 5, 0.2),
    makeIslamicBorder(780, "#c8a84e", 0.1),
  ]);
}

export function buildCelestialShabEBaratTemplate() {
  return wrap([
    makeArtboard("#050510"),
    makeRect({ width: 1080, height: 1080, fill: "#0a0a20", stroke: "", opacity: 0.3 }),
    makeFrame(30, "#c8a84e", 1.5, 0.2),
    ...makeArabesqueCorners(30, "#c8a84e", 0.15),
    ...makeStarField(40, "#c8a84e", { x1: 60, x2: 1020, y1: 50, y2: 500 }),
    makeCrescentMoon(540, 180, 80, "#c8a84e", 0.4),
    makeText("شب برات", {
      top: 400, fontSize: 85, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("NIGHT OF FORGIVENESS", {
      top: 510, fontSize: 35, fontFamily: "Playfair Display", fill: "#a0b0d0",
      fontWeight: "bold", charSpacing: 250,
    }),
    makeLine({ top: 570, width: 300, fill: "#c8a84e", opacity: 0.3 }),
    makeText("On this blessed night, Allah\nforgives more than the hairs\non the sheep of Banu Kalb", {
      top: 660, fontSize: 20, fontFamily: "Poppins", fill: "#7080a0",
      lineHeight: 1.6, fontStyle: "italic",
    }),
    ...makeCornerDots(45, 4, "#c8a84e"),
    makeIslamicBorder(820, "#c8a84e", 0.1),
  ]);
}

export function buildRoyalEmeraldQadrTemplate() {
  return wrap([
    makeArtboard("#030812"),
    makeFrame(28, "#c8a84e", 2, 0.25),
    makeFrame(44, "#1a6b4a", 1.5, 0.15),
    ...makeArabesqueCorners(28, "#c8a84e", 0.2),
    ...makeStarField(50, "#c8a84e", { x1: 50, x2: 1030, y1: 40, y2: 400 }),
    makeCrescentMoon(540, 150, 60, "#c8a84e", 0.45),
    makeText("ليلة القدر", {
      top: 350, fontSize: 95, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("LAYLATUL QADR", {
      top: 470, fontSize: 42, fontFamily: "Playfair Display", fill: "#ffffff",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeLine({ top: 530, width: 300, fill: "#c8a84e", opacity: 0.35 }),
    makeText("خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", {
      top: 600, fontSize: 40, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.6,
    }),
    makeText("Better than a thousand months", {
      top: 660, fontSize: 20, fontFamily: "Poppins", fill: "#6a8aaa",
      fontStyle: "italic",
    }),
    makeText("— Surah Al-Qadr, 97:3", {
      top: 700, fontSize: 14, fontFamily: "Poppins", fill: "#506a80",
    }),
    ...makeCornerStars(44, 8, "#c8a84e", 5, 0.2),
    makeIslamicBorder(830, "#c8a84e", 0.1),
  ]);
}

export function buildArabianCalligraphyDuaTemplate() {
  return wrap([
    makeArtboard("#0a0a14"),
    makeFrame(32, "#c8a84e", 2, 0.2),
    ...makeArabesqueCorners(32, "#c8a84e", 0.2),
    makeCircle({ radius: 280, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.04 }),
    makeCircle({ radius: 220, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.06 }),
    makeCircle({ radius: 160, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.08 }),
    ...makeMedallion(540, 250, 50, "#c8a84e"),
    makeText("حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ", {
      top: 430, fontSize: 55, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeLine({ top: 500, width: 250, fill: "#c8a84e", opacity: 0.3 }),
    makeText("Allah is Sufficient for us,\nand He is the Best Disposer of affairs", {
      top: 580, fontSize: 24, fontFamily: "Poppins", fill: "#8090a0",
      lineHeight: 1.5,
    }),
    makeText("— Surah Al-Imran, 3:173", {
      top: 660, fontSize: 14, fontFamily: "Poppins", fill: "#607080",
    }),
    makeIslamicBorder(800, "#c8a84e", 0.1),
    ...makeCornerDots(48, 4, "#c8a84e"),
  ]);
}

export function buildMamlukMiladTemplate() {
  return wrap([
    makeArtboard("#0a200a"),
    makeFrame(30, "#c8a84e", 2, 0.25),
    makeFrame(46, "#1a6b4a", 1, 0.1),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    makeFilledArch(540, 250, 450, 350, "#1a6b4a", 0.06),
    makeIslamicArch(540, 250, 430, 330, "#c8a84e", 0.25),
    makeText("ﷺ", {
      top: 280, fontSize: 60, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("MILAD-UN-NABI", {
      top: 450, fontSize: 50, fontFamily: "Playfair Display", fill: "#c8a84e",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeText("مولد النبي", {
      top: 530, fontSize: 50, fontFamily: "Amiri", fill: "#1a6b4a",
    }),
    makeLine({ top: 600, width: 280, fill: "#c8a84e", opacity: 0.3 }),
    makeText("Indeed, Allah confers blessing\nupon the Prophet", {
      top: 680, fontSize: 22, fontFamily: "Poppins", fill: "#6aaa6a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerStars(46, 8, "#c8a84e", 5, 0.2),
    makeIslamicBorder(850, "#c8a84e", 0.1),
  ]);
}

export function buildArabianGeneralIslamicTemplate() {
  return wrap([
    makeArtboard("#0a1a12"),
    makeFrame(32, "#c8a84e", 2, 0.2),
    makeFrame(48, "#1a6b4a", 1, 0.08),
    ...makeArabesqueCorners(32, "#c8a84e", 0.2),
    makeFilledArch(540, 230, 500, 380, "#1a6b4a", 0.05),
    makeIslamicArch(540, 230, 480, 360, "#c8a84e", 0.2),
    ...makeMedallion(540, 300, 45, "#c8a84e"),
    makeText("بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", {
      top: 450, fontSize: 48, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("In the Name of Allah,\nthe Most Gracious, the Most Merciful", {
      top: 560, fontSize: 24, fontFamily: "Poppins", fill: "#7aaa7a",
      lineHeight: 1.5,
    }),
    makeLine({ top: 640, width: 300, fill: "#c8a84e", opacity: 0.3 }),
    makeText("Begin every good deed\nwith the name of Allah", {
      top: 720, fontSize: 20, fontFamily: "Poppins", fill: "#5a8a5a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerStars(48, 8, "#c8a84e", 5, 0.2),
    makeIslamicBorder(860, "#c8a84e", 0.1),
  ]);
}

export function buildArabianRamadanLanternTemplate() {
  return wrap([
    makeArtboard("#0a0a1a"),
    makeFrame(30, "#c8a84e", 2, 0.25),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    makeCrescentMoon(180, 130, 30, "#c8a84e", 0.3),
    makeCrescentMoon(900, 130, 25, "#c8a84e", 0.25),
    ...makeStarField(15, "#c8a84e", { x1: 100, x2: 980, y1: 60, y2: 250 }),
    makeText("RAMADAN", {
      top: 380, fontSize: 80, fontFamily: "Playfair Display", fill: "#c8a84e",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeText("MUBARAK", {
      top: 480, fontSize: 50, fontFamily: "Poppins", fill: "#ffffff",
      fontWeight: "300", charSpacing: 500,
    }),
    makeLine({ top: 540, width: 300, fill: "#c8a84e", opacity: 0.35 }),
    ...makeHorizontalDots(545, 7, 25, "#c8a84e", 0.25),
    makeText("شَهْرُ رَمَضَانَ ٱلَّذِىٓ أُنزِلَ فِيهِ ٱلْقُرْآنُ", {
      top: 620, fontSize: 30, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("The month in which the\nQuran was revealed", {
      top: 710, fontSize: 22, fontFamily: "Poppins", fill: "#7a7aa0",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerDiamonds(30, 14, "#c8a84e"),
    makeIslamicBorder(840, "#c8a84e", 0.1),
  ]);
}

// ── NEW Arabian/Ancient Templates ─────────────────────────────────────────────

export function buildAncientParchmentEidTemplate() {
  return wrap([
    makeArtboard("#1a1408"),
    makeRect({ width: 1080, height: 1080, fill: "#f5e6c8", stroke: "", opacity: 0.04 }),
    makeFrame(25, "#8a6a2a", 3, 0.35),
    makeFrame(40, "#c8a84e", 1, 0.15),
    makeFrame(55, "#8a6a2a", 0.5, 0.1),
    ...makeArabesqueCorners(25, "#c8a84e", 0.3),
    makeFilledArch(540, 200, 550, 400, "#c8a84e", 0.04),
    makeIslamicArch(540, 200, 530, 380, "#c8a84e", 0.3),
    makeIslamicArch(540, 200, 490, 350, "#8a6a2a", 0.15),
    ...makeMedallion(540, 250, 55, "#c8a84e"),
    makeText("عيد مبارك", {
      top: 420, fontSize: 90, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("EID MUBARAK", {
      top: 530, fontSize: 55, fontFamily: "Playfair Display", fill: "#e0c880",
      fontWeight: "bold", charSpacing: 450,
    }),
    makeLine({ top: 590, width: 350, fill: "#c8a84e", opacity: 0.4 }),
    ...makeHorizontalDots(596, 9, 20, "#c8a84e", 0.3),
    makeText("On ancient scrolls of blessing\nwe write your happiness", {
      top: 680, fontSize: 22, fontFamily: "Poppins", fill: "#9a8a5a",
      lineHeight: 1.6, fontStyle: "italic",
    }),
    ...makeCornerStars(40, 10, "#c8a84e", 8, 0.25),
    ...makeCornerDiamonds(55, 10, "#8a6a2a"),
    makeIslamicBorder(820, "#c8a84e", 0.15),
    makeIslamicBorder(840, "#8a6a2a", 0.08),
  ]);
}

export function buildOttomanRoyalEidTemplate() {
  return wrap([
    makeArtboard("#0a0510"),
    makeRect({ width: 1080, height: 1080, fill: "#1a0a20", stroke: "", opacity: 0.3 }),
    makeFrame(28, "#c8a84e", 2.5, 0.3),
    makeFrame(44, "#7a3a6a", 1.5, 0.15),
    makeFrame(58, "#c8a84e", 0.5, 0.08),
    ...makeArabesqueCorners(28, "#c8a84e", 0.25),
    makeCircle({ top: 280, radius: 180, fill: "", stroke: "#c8a84e", strokeWidth: 2, opacity: 0.08 }),
    makeCircle({ top: 280, radius: 140, fill: "", stroke: "#7a3a6a", strokeWidth: 1.5, opacity: 0.1 }),
    makeCircle({ top: 280, radius: 100, fill: "#c8a84e", stroke: "", opacity: 0.02 }),
    ...makeMedallion(540, 280, 60, "#c8a84e"),
    makeText("عيد سعيد", {
      top: 440, fontSize: 85, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("BLESSED EID", {
      top: 550, fontSize: 45, fontFamily: "Playfair Display", fill: "#d4b0d0",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeLine({ top: 610, width: 300, fill: "#c8a84e", opacity: 0.35 }),
    makeText("May the blessings of this\njoyous occasion fill your heart\nwith peace and happiness", {
      top: 710, fontSize: 20, fontFamily: "Poppins", fill: "#9a7a9a",
      lineHeight: 1.6, fontStyle: "italic",
    }),
    makeVerticalLine(120, 200, 880, "#c8a84e", 0.05),
    makeVerticalLine(960, 200, 880, "#c8a84e", 0.05),
    ...makeCornerStars(58, 8, "#c8a84e", 8, 0.2),
    makeIslamicBorder(860, "#c8a84e", 0.12),
  ]);
}

export function buildMoroccanMosaicRamadanTemplate() {
  return wrap([
    makeArtboard("#0d1a28"),
    makeFrame(30, "#c8a84e", 2, 0.25),
    makeFrame(48, "#2a6a8a", 1, 0.1),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    // Geometric mosaic pattern
    makeCircle({ top: 540, radius: 350, fill: "", stroke: "#2a6a8a", strokeWidth: 1, opacity: 0.04 }),
    makeCircle({ top: 540, radius: 280, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.06 }),
    makeCircle({ top: 540, radius: 210, fill: "", stroke: "#2a6a8a", strokeWidth: 1, opacity: 0.08 }),
    makeRect({ width: 500, height: 500, fill: "", stroke: "#c8a84e", strokeWidth: 0.5, opacity: 0.04, angle: 45 }),
    makeRect({ width: 400, height: 400, fill: "", stroke: "#2a6a8a", strokeWidth: 0.5, opacity: 0.06, angle: 45 }),
    makeCrescentMoon(540, 200, 50, "#c8a84e", 0.4),
    ...makeStarField(20, "#c8a84e", { x1: 80, x2: 1000, y1: 60, y2: 300 }),
    makeText("رمضان كريم", {
      top: 400, fontSize: 80, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("RAMADAN KAREEM", {
      top: 500, fontSize: 40, fontFamily: "Playfair Display", fill: "#7ab0d0",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeLine({ top: 560, width: 320, fill: "#c8a84e", opacity: 0.35 }),
    makeText("The month of mercy,\nforgiveness, and blessings", {
      top: 650, fontSize: 22, fontFamily: "Poppins", fill: "#6a90a0",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerDiamonds(48, 12, "#c8a84e"),
    makeIslamicBorder(830, "#c8a84e", 0.12),
  ]);
}

export function buildPersianGardenJummaTemplate() {
  return wrap([
    makeArtboard("#081a0d"),
    makeFrame(32, "#c8a84e", 2, 0.2),
    makeFrame(50, "#2a7a4a", 1, 0.08),
    ...makeArabesqueCorners(32, "#c8a84e", 0.2),
    makeFilledArch(540, 180, 600, 450, "#2a7a4a", 0.04),
    makeIslamicArch(540, 180, 580, 430, "#c8a84e", 0.2),
    makeDomeShape(540, 140, 300, 100, "#c8a84e", 0.03),
    ...makeMedallion(540, 220, 45, "#c8a84e"),
    makeText("جمعة مباركة", {
      top: 380, fontSize: 75, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("JUMMA MUBARAK", {
      top: 480, fontSize: 42, fontFamily: "Playfair Display", fill: "#a0d0a0",
      fontWeight: "bold", charSpacing: 300,
    }),
    makeLine({ top: 540, width: 280, fill: "#c8a84e", opacity: 0.3 }),
    makeText("إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ", {
      top: 610, fontSize: 24, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("Indeed, Allah and His angels\nsend blessings upon the Prophet", {
      top: 690, fontSize: 20, fontFamily: "Poppins", fill: "#6a9a6a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeText("— Surah Al-Ahzab, 33:56", {
      top: 750, fontSize: 13, fontFamily: "Poppins", fill: "#4a7a4a",
    }),
    ...makeCornerStars(50, 8, "#c8a84e", 6, 0.2),
    makeIslamicBorder(850, "#c8a84e", 0.1),
  ]);
}

export function buildAndalusianEidAdhaTemplate() {
  return wrap([
    makeArtboard("#1a0a05"),
    makeRect({ width: 1080, height: 350, top: 850, fill: "#2a1508", stroke: "", opacity: 0.3 }),
    makeFrame(30, "#c8a84e", 2.5, 0.3),
    makeFrame(46, "#8a4a2a", 1, 0.12),
    ...makeArabesqueCorners(30, "#c8a84e", 0.25),
    makeCircle({ top: 300, radius: 220, fill: "", stroke: "#c8a84e", strokeWidth: 1.5, opacity: 0.06 }),
    makeCircle({ top: 300, radius: 170, fill: "", stroke: "#8a4a2a", strokeWidth: 1, opacity: 0.08 }),
    ...makeMedallion(540, 300, 50, "#c8a84e"),
    makeText("عيد الأضحى", {
      top: 180, fontSize: 70, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("EID UL-ADHA", {
      top: 430, fontSize: 55, fontFamily: "Playfair Display", fill: "#e0c880",
      fontWeight: "bold", charSpacing: 450,
    }),
    makeLine({ top: 500, width: 300, fill: "#c8a84e", opacity: 0.35 }),
    ...makeHorizontalDots(506, 7, 25, "#c8a84e", 0.3),
    makeText("فَصَلِّ لِرَبِّكَ وَٱنْحَرْ", {
      top: 580, fontSize: 38, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("So pray to your Lord\nand sacrifice to Him", {
      top: 660, fontSize: 22, fontFamily: "Poppins", fill: "#9a7a5a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeText("— Surah Al-Kawthar, 108:2", {
      top: 720, fontSize: 13, fontFamily: "Poppins", fill: "#7a5a3a",
    }),
    ...makeCornerDiamonds(46, 12, "#c8a84e"),
    makeIslamicBorder(810, "#c8a84e", 0.12),
  ]);
}

export function buildDamascusRoseQuranTemplate() {
  return wrap([
    makeArtboard("#1a0a14"),
    makeRect({ width: 1080, height: 1080, fill: "#200a18", stroke: "", opacity: 0.2 }),
    makeFrame(28, "#c8a84e", 2, 0.25),
    makeFrame(44, "#8a3a5a", 1, 0.1),
    ...makeArabesqueCorners(28, "#c8a84e", 0.2),
    makeFilledArch(540, 220, 480, 370, "#8a3a5a", 0.04),
    makeIslamicArch(540, 220, 460, 350, "#c8a84e", 0.25),
    ...makeMedallion(540, 270, 40, "#c8a84e"),
    makeText("بِسْمِ ٱللَّهِ", {
      top: 160, fontSize: 50, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.6,
    }),
    makeText("وَلَقَدْ يَسَّرْنَا ٱلْقُرْآنَ لِلذِّكْرِ", {
      top: 430, fontSize: 38, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeLine({ top: 490, width: 280, fill: "#c8a84e", opacity: 0.3 }),
    makeText("And We have certainly made\nthe Quran easy to remember", {
      top: 560, fontSize: 24, fontFamily: "Poppins", fill: "#b07090",
      lineHeight: 1.5,
    }),
    makeText("فَهَلْ مِن مُّدَّكِرٍ", {
      top: 650, fontSize: 35, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("So is there any who will remember?", {
      top: 710, fontSize: 18, fontFamily: "Poppins", fill: "#907080",
      fontStyle: "italic",
    }),
    makeText("— Surah Al-Qamar, 54:17", {
      top: 750, fontSize: 13, fontFamily: "Poppins", fill: "#705060",
    }),
    ...makeCornerStars(44, 8, "#c8a84e", 8, 0.2),
    makeIslamicBorder(840, "#c8a84e", 0.1),
  ]);
}

export function buildSultanateGoldHadithTemplate() {
  return wrap([
    makeArtboard("#0f0a00"),
    makeRect({ width: 1080, height: 1080, fill: "#1a1400", stroke: "", opacity: 0.3 }),
    makeFrame(25, "#c8a84e", 3, 0.35),
    makeFrame(42, "#c8a84e", 1.5, 0.15),
    makeFrame(56, "#8a7a2a", 0.5, 0.08),
    ...makeArabesqueCorners(25, "#c8a84e", 0.3),
    makeCircle({ top: 300, radius: 200, fill: "", stroke: "#c8a84e", strokeWidth: 2, opacity: 0.08 }),
    makeCircle({ top: 300, radius: 150, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.1 }),
    ...makeMedallion(540, 300, 55, "#c8a84e"),
    makeText("ﷺ", {
      top: 170, fontSize: 50, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.4,
    }),
    makeText("إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ", {
      top: 440, fontSize: 48, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeLine({ top: 500, width: 320, fill: "#c8a84e", opacity: 0.4 }),
    makeText("Actions are judged\nby their intentions", {
      top: 570, fontSize: 28, fontFamily: "Playfair Display", fill: "#e0d0a0",
      lineHeight: 1.5, fontWeight: "bold",
    }),
    makeText("And every person will get\nonly what they intended", {
      top: 670, fontSize: 20, fontFamily: "Poppins", fill: "#8a8050",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeText("— Sahih al-Bukhari & Muslim", {
      top: 740, fontSize: 14, fontFamily: "Poppins", fill: "#6a6040",
    }),
    ...makeCornerDiamonds(42, 14, "#c8a84e"),
    ...makeCornerStars(56, 6, "#8a7a2a", 6, 0.15),
    makeIslamicBorder(830, "#c8a84e", 0.12),
  ]);
}

export function buildArabianNightShabMerajTemplate() {
  return wrap([
    makeArtboard("#030510"),
    makeRect({ width: 1080, height: 1080, fill: "#0a0820", stroke: "", opacity: 0.3 }),
    makeFrame(30, "#c8a84e", 2, 0.2),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    ...makeStarField(60, "#c8a84e", { x1: 50, x2: 1030, y1: 40, y2: 600 }),
    makeCrescentMoon(540, 150, 70, "#c8a84e", 0.45),
    // Ascending light beam
    makeRect({ top: 540, width: 3, height: 600, fill: "#c8a84e", stroke: "", opacity: 0.08 }),
    makeRect({ top: 540, width: 60, height: 700, fill: "#c8a84e", stroke: "", opacity: 0.02 }),
    makeText("الإسراء والمعراج", {
      top: 380, fontSize: 70, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("THE NIGHT JOURNEY", {
      top: 480, fontSize: 38, fontFamily: "Playfair Display", fill: "#a0b0e0",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeLine({ top: 540, width: 300, fill: "#c8a84e", opacity: 0.3 }),
    makeText("سُبْحَـٰنَ ٱلَّذِىٓ أَسْرَىٰ بِعَبْدِهِۦ لَيْلًا", {
      top: 620, fontSize: 26, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("Glory be to the One Who took\nHis servant on a night journey", {
      top: 700, fontSize: 20, fontFamily: "Poppins", fill: "#7080b0",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeText("— Surah Al-Isra, 17:1", {
      top: 760, fontSize: 13, fontFamily: "Poppins", fill: "#506080",
    }),
    ...makeCornerDots(45, 4, "#c8a84e"),
    makeIslamicBorder(850, "#c8a84e", 0.1),
  ]);
}

export function buildMamlukTurquoiseNewYearTemplate() {
  return wrap([
    makeArtboard("#051a1a"),
    makeFrame(30, "#c8a84e", 2, 0.25),
    makeFrame(48, "#2a8a8a", 1, 0.1),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    makeCircle({ top: 540, radius: 300, fill: "", stroke: "#2a8a8a", strokeWidth: 1, opacity: 0.05 }),
    makeCircle({ top: 540, radius: 240, fill: "", stroke: "#c8a84e", strokeWidth: 1, opacity: 0.06 }),
    makeCrescentMoon(540, 200, 55, "#c8a84e", 0.4),
    ...makeStarField(15, "#c8a84e", { x1: 100, x2: 980, y1: 60, y2: 300 }),
    makeText("١٤٤٧", {
      top: 370, fontSize: 100, fontFamily: "Amiri", fill: "#c8a84e",
      fontWeight: "bold",
    }),
    makeText("HIJRI NEW YEAR", {
      top: 490, fontSize: 40, fontFamily: "Playfair Display", fill: "#80c0c0",
      fontWeight: "bold", charSpacing: 350,
    }),
    makeLine({ top: 550, width: 300, fill: "#c8a84e", opacity: 0.3 }),
    makeText("A new beginning,\na renewed faith, a fresh start", {
      top: 640, fontSize: 22, fontFamily: "Poppins", fill: "#5a9a9a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerStars(48, 8, "#c8a84e", 6, 0.2),
    makeIslamicBorder(830, "#c8a84e", 0.12),
  ]);
}

export function buildGoldenDomeDuaTemplate() {
  return wrap([
    makeArtboard("#0a0a05"),
    makeFrame(28, "#c8a84e", 2.5, 0.3),
    makeFrame(44, "#c8a84e", 1, 0.1),
    ...makeArabesqueCorners(28, "#c8a84e", 0.25),
    makeDomeShape(540, 170, 500, 200, "#c8a84e", 0.04),
    makeDomeShape(540, 170, 450, 180, "#c8a84e", 0.02),
    ...makeMedallion(540, 220, 50, "#c8a84e"),
    makeText("رَبَّنَا ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً", {
      top: 400, fontSize: 36, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("وَفِى ٱلْـَٔاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ", {
      top: 460, fontSize: 32, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.8,
    }),
    makeLine({ top: 520, width: 350, fill: "#c8a84e", opacity: 0.4 }),
    makeText("Our Lord, give us good in this world\nand good in the Hereafter,\nand save us from the Fire", {
      top: 620, fontSize: 22, fontFamily: "Poppins", fill: "#8a8050",
      lineHeight: 1.6,
    }),
    makeText("— Surah Al-Baqarah, 2:201", {
      top: 710, fontSize: 14, fontFamily: "Poppins", fill: "#6a6040",
    }),
    ...makeCornerDiamonds(44, 12, "#c8a84e"),
    makeIslamicBorder(820, "#c8a84e", 0.12),
  ]);
}

export function buildArabianTealGeneralTemplate() {
  return wrap([
    makeArtboard("#0a1420"),
    makeFrame(30, "#c8a84e", 2, 0.2),
    makeFrame(48, "#2a7a9a", 1, 0.08),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    makeFilledArch(540, 240, 520, 400, "#2a7a9a", 0.04),
    makeIslamicArch(540, 240, 500, 380, "#c8a84e", 0.2),
    ...makeMedallion(540, 300, 45, "#c8a84e"),
    makeText("ٱللَّهُ أَكْبَرُ", {
      top: 440, fontSize: 70, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("ALLAHU AKBAR", {
      top: 540, fontSize: 35, fontFamily: "Playfair Display", fill: "#80b8d0",
      fontWeight: "bold", charSpacing: 400,
    }),
    makeLine({ top: 600, width: 280, fill: "#c8a84e", opacity: 0.3 }),
    makeText("Allah is the Greatest\nIn every moment, in every breath", {
      top: 680, fontSize: 22, fontFamily: "Poppins", fill: "#5a8aa0",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    ...makeCornerStars(48, 8, "#c8a84e", 5, 0.2),
    makeIslamicBorder(850, "#c8a84e", 0.1),
  ]);
}

export function buildAbbasidCalligraphyEidTemplate() {
  return wrap([
    makeArtboard("#0a0a0a"),
    makeRect({ width: 1080, height: 1080, fill: "#141414", stroke: "", opacity: 0.3 }),
    makeFrame(25, "#c8a84e", 3, 0.35),
    makeFrame(40, "#c8a84e", 1.5, 0.18),
    ...makeArabesqueCorners(25, "#c8a84e", 0.3),
    // Multiple concentric geometric shapes
    makeCircle({ radius: 300, fill: "", stroke: "#c8a84e", strokeWidth: 0.5, opacity: 0.04 }),
    makeCircle({ radius: 250, fill: "", stroke: "#c8a84e", strokeWidth: 0.5, opacity: 0.05 }),
    makeCircle({ radius: 200, fill: "", stroke: "#c8a84e", strokeWidth: 0.5, opacity: 0.06 }),
    makeRect({ width: 420, height: 420, fill: "", stroke: "#c8a84e", strokeWidth: 0.5, opacity: 0.04, angle: 45 }),
    makeRect({ width: 340, height: 340, fill: "", stroke: "#c8a84e", strokeWidth: 0.5, opacity: 0.05, angle: 45 }),
    ...makeMedallion(540, 540, 70, "#c8a84e"),
    makeText("عيد مبارك", {
      top: 360, fontSize: 95, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("EID", {
      top: 540, fontSize: 130, fontFamily: "Playfair Display", fill: "#ffffff",
      fontWeight: "bold", charSpacing: 600, opacity: 0.07,
    }),
    makeText("MUBARAK", {
      top: 680, fontSize: 50, fontFamily: "Poppins", fill: "#c8a84e",
      fontWeight: "300", charSpacing: 600,
    }),
    makeLine({ top: 740, width: 400, fill: "#c8a84e", opacity: 0.3 }),
    ...makeHorizontalDots(746, 11, 20, "#c8a84e", 0.25),
    makeText("Taqabbal Allahu minna wa minkum", {
      top: 800, fontSize: 18, fontFamily: "Poppins", fill: "#8a7a50",
      fontStyle: "italic",
    }),
    ...makeCornerDiamonds(40, 14, "#c8a84e"),
    makeIslamicBorder(900, "#c8a84e", 0.1),
  ]);
}

export function buildArabianMidnightQadrTemplate() {
  return wrap([
    makeArtboard("#020208"),
    makeFrame(28, "#c8a84e", 2, 0.25),
    makeFrame(46, "#2a2a6a", 1, 0.08),
    ...makeArabesqueCorners(28, "#c8a84e", 0.2),
    ...makeStarField(80, "#c8a84e", { x1: 40, x2: 1040, y1: 30, y2: 500 }),
    makeCrescentMoon(540, 130, 80, "#c8a84e", 0.5),
    makeCircle({ top: 130, radius: 120, fill: "#c8a84e", stroke: "", opacity: 0.02 }),
    makeText("ليلة القدر", {
      top: 350, fontSize: 100, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("THE NIGHT OF DECREE", {
      top: 470, fontSize: 32, fontFamily: "Playfair Display", fill: "#8080c0",
      fontWeight: "bold", charSpacing: 300,
    }),
    makeLine({ top: 530, width: 350, fill: "#c8a84e", opacity: 0.35 }),
    makeText("إِنَّآ أَنزَلْنَـٰهُ فِى لَيْلَةِ ٱلْقَدْرِ", {
      top: 610, fontSize: 35, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.6,
    }),
    makeText("Indeed, We sent it down\non the Night of Decree", {
      top: 690, fontSize: 22, fontFamily: "Poppins", fill: "#6a6a9a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeText("— Surah Al-Qadr, 97:1", {
      top: 750, fontSize: 14, fontFamily: "Poppins", fill: "#4a4a7a",
    }),
    ...makeCornerStars(46, 8, "#c8a84e", 5, 0.2),
    makeIslamicBorder(840, "#c8a84e", 0.1),
  ]);
}

export function buildSamarkandArchMiladTemplate() {
  return wrap([
    makeArtboard("#0a1a0a"),
    makeFrame(28, "#c8a84e", 2.5, 0.3),
    makeFrame(44, "#1a6b4a", 1.5, 0.12),
    ...makeArabesqueCorners(28, "#c8a84e", 0.25),
    // Triple arch
    makeFilledArch(350, 200, 320, 280, "#1a6b4a", 0.04),
    makeIslamicArch(350, 200, 300, 260, "#c8a84e", 0.15),
    makeFilledArch(540, 180, 380, 320, "#1a6b4a", 0.05),
    makeIslamicArch(540, 180, 360, 300, "#c8a84e", 0.25),
    makeFilledArch(730, 200, 320, 280, "#1a6b4a", 0.04),
    makeIslamicArch(730, 200, 300, 260, "#c8a84e", 0.15),
    ...makeMedallion(540, 230, 40, "#c8a84e"),
    makeText("ﷺ", {
      top: 160, fontSize: 40, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("MILAD-UN-NABI", {
      top: 430, fontSize: 50, fontFamily: "Playfair Display", fill: "#c8a84e",
      fontWeight: "bold", charSpacing: 300,
    }),
    makeText("مولد النبي الشريف", {
      top: 520, fontSize: 45, fontFamily: "Amiri", fill: "#4a9a4a",
    }),
    makeLine({ top: 590, width: 300, fill: "#c8a84e", opacity: 0.3 }),
    makeText("وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ", {
      top: 660, fontSize: 30, fontFamily: "Amiri", fill: "#c8a84e", opacity: 0.5,
    }),
    makeText("And indeed, you are of a\ngreat moral character", {
      top: 740, fontSize: 20, fontFamily: "Poppins", fill: "#6a9a6a",
      lineHeight: 1.5, fontStyle: "italic",
    }),
    makeText("— Surah Al-Qalam, 68:4", {
      top: 800, fontSize: 13, fontFamily: "Poppins", fill: "#4a7a4a",
    }),
    ...makeCornerDiamonds(44, 12, "#c8a84e"),
    makeIslamicBorder(870, "#c8a84e", 0.1),
  ]);
}

export function buildArabianForgivenessBaratTemplate() {
  return wrap([
    makeArtboard("#080510"),
    makeFrame(30, "#c8a84e", 2, 0.2),
    makeFrame(48, "#4a2a6a", 1, 0.08),
    ...makeArabesqueCorners(30, "#c8a84e", 0.2),
    ...makeStarField(50, "#c8a84e", { x1: 50, x2: 1030, y1: 40, y2: 500 }),
    makeCrescentMoon(540, 160, 65, "#c8a84e", 0.45),
    makeCircle({ top: 160, radius: 100, fill: "#c8a84e", stroke: "", opacity: 0.02 }),
    makeText("لَيْلَةُ الْبَرَاءَةِ", {
      top: 380, fontSize: 80, fontFamily: "Amiri", fill: "#c8a84e",
    }),
    makeText("NIGHT OF SALVATION", {
      top: 490, fontSize: 35, fontFamily: "Playfair Display", fill: "#b090d0",
      fontWeight: "bold", charSpacing: 300,
    }),
    makeLine({ top: 550, width: 320, fill: "#c8a84e", opacity: 0.3 }),
    makeText("Seek forgiveness on this\nblessed night, for Allah descends\nto the lowest heaven", {
      top: 650, fontSize: 20, fontFamily: "Poppins", fill: "#8070a0",
      lineHeight: 1.6, fontStyle: "italic",
    }),
    ...makeCornerStars(48, 8, "#c8a84e", 5, 0.2),
    ...makeCornerDots(30, 5, "#c8a84e"),
    makeIslamicBorder(830, "#c8a84e", 0.1),
  ]);
}
