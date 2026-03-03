// Each builder returns a Fabric.js JSON-compatible object array for canvas.loadFromJSON
// The artboard is always 1080x1080 (square default) and objects are positioned relative to center

function makeArtboard(fill = "#0d3320") {
  return {
    type: "rect",
    originX: "center",
    originY: "center",
    left: 540,
    top: 540,
    width: 1080,
    height: 1080,
    fill,
    stroke: "rgba(255,255,255,0.12)",
    strokeWidth: 1,
    selectable: false,
    evented: false,
    name: "__artboard",
  };
}

function makeText(text, opts = {}) {
  return {
    type: "i-text",
    originX: "center",
    originY: "center",
    left: 540,
    top: 540,
    fontFamily: "Playfair Display",
    fontSize: 64,
    fill: "#d4a843",
    textAlign: "center",
    ...opts,
    text,
  };
}

function makeCircle(opts = {}) {
  return {
    type: "circle",
    originX: "center",
    originY: "center",
    left: 540,
    top: 540,
    radius: 50,
    fill: "",
    stroke: "#d4a843",
    strokeWidth: 2,
    ...opts,
  };
}

function makeLine(opts = {}) {
  return {
    type: "rect",
    originX: "center",
    originY: "center",
    left: 540,
    top: 540,
    width: 200,
    height: 1,
    fill: "#d4a843",
    ...opts,
  };
}

// --- Existing Templates ---

export function buildMinimalEidFitrTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0d3320"),
      makeText("Eid Mubarak", {
        top: 500,
        fontSize: 80,
        fontFamily: "Playfair Display",
        fill: "#d4a843",
        fontWeight: "bold",
      }),
      makeText("May this blessed day bring you joy and peace", {
        top: 600,
        fontSize: 28,
        fontFamily: "Poppins",
        fill: "#e8dcc8",
        fontWeight: "normal",
      }),
      makeCircle({ top: 300, radius: 80, strokeWidth: 3 }),
      makeCircle({ top: 300, radius: 60, fill: "#d4a843", stroke: "", opacity: 0.15 }),
    ],
  };
}

export function buildGeometricEidAdhaTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#1a1a2e"),
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 540,
        width: 1000,
        height: 1000,
        fill: "",
        stroke: "#d4a843",
        strokeWidth: 2,
      },
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 540,
        width: 960,
        height: 960,
        fill: "",
        stroke: "#d4a843",
        strokeWidth: 1,
        opacity: 0.5,
      },
      makeText("Eid ul-Adha\nMubarak", {
        top: 480,
        fontSize: 72,
        fill: "#ffffff",
        fontWeight: "bold",
      }),
      makeText("Celebrating Faith & Sacrifice", {
        top: 620,
        fontSize: 26,
        fontFamily: "Poppins",
        fill: "#d4a843",
      }),
    ],
  };
}

export function buildFloralRamadanTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#1a0a2e"),
      makeCircle({ top: 200, radius: 100 }),
      makeCircle({ top: 200, radius: 70, strokeWidth: 1, opacity: 0.6 }),
      makeText("Ramadan\nKareem", {
        top: 480,
        fontSize: 80,
        fill: "#d4a843",
        fontWeight: "bold",
      }),
      makeText("May this holy month bring you\npeace and blessings", {
        top: 650,
        fontSize: 24,
        fontFamily: "Poppins",
        fill: "#e0d0f0",
      }),
      makeLine({ top: 850 }),
    ],
  };
}

export function buildCalligraphyEidTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0a1628"),
      makeText("\u0639\u064A\u062F \u0645\u0628\u0627\u0631\u0643", {
        top: 400,
        fontSize: 100,
        fontFamily: "Amiri",
        fill: "#d4a843",
        fontWeight: "bold",
      }),
      makeText("Eid Mubarak", {
        top: 540,
        fontSize: 48,
        fontFamily: "Playfair Display",
        fill: "#ffffff",
      }),
      makeText("Wishing you blessings and joy", {
        top: 640,
        fontSize: 24,
        fontFamily: "Poppins",
        fill: "#8899aa",
      }),
      makeLine({ top: 580, width: 300, opacity: 0.6 }),
    ],
  };
}

export function buildMinimalIslamicNewYearTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#ffffff"),
      makeText("Happy\nIslamic New Year", {
        top: 450,
        fontSize: 64,
        fill: "#0d3320",
        fontWeight: "bold",
      }),
      makeText("A fresh start, a new beginning", {
        top: 600,
        fontSize: 24,
        fontFamily: "Poppins",
        fill: "#6b7280",
      }),
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 250,
        width: 60,
        height: 60,
        fill: "#d4a843",
        angle: 45,
      },
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 250,
        width: 40,
        height: 40,
        fill: "#0d3320",
        angle: 45,
      },
    ],
  };
}

export function buildOrnateShabEBaratTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0f0f23"),
      makeCircle({ left: 200, top: 200, radius: 4, fill: "#d4a843", stroke: "", opacity: 0.8 }),
      makeCircle({ left: 800, top: 150, radius: 3, fill: "#d4a843", stroke: "", opacity: 0.6 }),
      makeCircle({ left: 350, top: 120, radius: 5, fill: "#d4a843", stroke: "", opacity: 0.7 }),
      makeCircle({ left: 700, top: 300, radius: 3, fill: "#d4a843", stroke: "", opacity: 0.5 }),
      makeText("Shab-e-Barat\nMubarak", {
        top: 460,
        fontSize: 72,
        fill: "#ffffff",
        fontWeight: "bold",
      }),
      makeText("The Night of Forgiveness", {
        top: 620,
        fontSize: 28,
        fontFamily: "Poppins",
        fill: "#d4a843",
      }),
      makeText("May Allah forgive all your sins\nand bless you with His mercy", {
        top: 740,
        fontSize: 22,
        fontFamily: "Poppins",
        fill: "#8888aa",
      }),
    ],
  };
}

// --- NEW Templates ---

export function buildMiladUnNabiTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0a2818"),
      // Outer decorative circle
      makeCircle({ top: 280, radius: 120, stroke: "#d4a843", strokeWidth: 2 }),
      makeCircle({ top: 280, radius: 100, stroke: "#d4a843", strokeWidth: 1, opacity: 0.4 }),
      // Inner glow
      makeCircle({ top: 280, radius: 60, fill: "#d4a843", stroke: "", opacity: 0.08 }),
      makeText("\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645", {
        top: 280,
        fontSize: 40,
        fontFamily: "Amiri",
        fill: "#d4a843",
      }),
      makeText("Eid Milad-un-Nabi", {
        top: 480,
        fontSize: 72,
        fontFamily: "Playfair Display",
        fill: "#ffffff",
        fontWeight: "bold",
      }),
      makeText("Celebrating the Birth of\nProphet Muhammad (PBUH)", {
        top: 600,
        fontSize: 26,
        fontFamily: "Poppins",
        fill: "#b8d4b8",
      }),
      makeLine({ top: 700, width: 250, opacity: 0.5 }),
      makeText("May his teachings guide your path", {
        top: 760,
        fontSize: 22,
        fontFamily: "Poppins",
        fill: "#7a9a7a",
      }),
    ],
  };
}

export function buildRamadanIftarTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#1a0f2e"),
      // Stars scattered
      makeCircle({ left: 180, top: 150, radius: 3, fill: "#ffd700", stroke: "", opacity: 0.7 }),
      makeCircle({ left: 850, top: 180, radius: 4, fill: "#ffd700", stroke: "", opacity: 0.5 }),
      makeCircle({ left: 300, top: 100, radius: 2, fill: "#ffd700", stroke: "", opacity: 0.8 }),
      makeCircle({ left: 750, top: 120, radius: 3, fill: "#ffd700", stroke: "", opacity: 0.6 }),
      makeCircle({ left: 450, top: 80, radius: 2, fill: "#ffd700", stroke: "", opacity: 0.4 }),
      makeCircle({ left: 650, top: 90, radius: 3, fill: "#ffd700", stroke: "", opacity: 0.7 }),
      // Crescent outline
      makeCircle({ top: 300, radius: 90, stroke: "#ffd700", strokeWidth: 3 }),
      makeCircle({ left: 570, top: 280, radius: 75, fill: "#1a0f2e", stroke: "" }),
      makeText("Ramadan\nIftar Party", {
        top: 510,
        fontSize: 68,
        fill: "#ffd700",
        fontWeight: "bold",
      }),
      makeText("You Are Cordially Invited", {
        top: 650,
        fontSize: 30,
        fontFamily: "Poppins",
        fill: "#ffffff",
      }),
      makeLine({ top: 720, width: 280, fill: "#ffd700", opacity: 0.6 }),
      makeText("Join us for an evening of\nfood, prayer & fellowship", {
        top: 800,
        fontSize: 22,
        fontFamily: "Poppins",
        fill: "#c0a0e0",
      }),
    ],
  };
}

export function buildJummaMubarakTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0d2137"),
      // Geometric border
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 540,
        width: 1020,
        height: 1020,
        fill: "",
        stroke: "#d4a843",
        strokeWidth: 1,
        opacity: 0.3,
      },
      // Decorative arch shape (using circles)
      makeCircle({ top: 250, radius: 150, stroke: "#d4a843", strokeWidth: 2, opacity: 0.6 }),
      makeCircle({ top: 250, radius: 120, stroke: "#d4a843", strokeWidth: 1, opacity: 0.3 }),
      makeText("\u062C\u0645\u0639\u0629 \u0645\u0628\u0627\u0631\u0643\u0629", {
        top: 420,
        fontSize: 80,
        fontFamily: "Amiri",
        fill: "#d4a843",
        fontWeight: "bold",
      }),
      makeText("Jumma Mubarak", {
        top: 540,
        fontSize: 52,
        fontFamily: "Playfair Display",
        fill: "#ffffff",
      }),
      makeLine({ top: 610, width: 200, fill: "#d4a843", opacity: 0.5 }),
      makeText("May this blessed Friday bring you\npeace and barakah", {
        top: 700,
        fontSize: 24,
        fontFamily: "Poppins",
        fill: "#8899bb",
      }),
    ],
  };
}

export function buildEidGoldLuxuryTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0a0a0a"),
      // Triple border luxury frame
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 540,
        width: 1040,
        height: 1040,
        fill: "",
        stroke: "#d4a843",
        strokeWidth: 1,
        opacity: 0.2,
      },
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 540,
        width: 1000,
        height: 1000,
        fill: "",
        stroke: "#d4a843",
        strokeWidth: 2,
      },
      {
        type: "rect",
        originX: "center",
        originY: "center",
        left: 540,
        top: 540,
        width: 960,
        height: 960,
        fill: "",
        stroke: "#d4a843",
        strokeWidth: 1,
        opacity: 0.2,
      },
      // Corner diamonds
      { type: "rect", originX: "center", originY: "center", left: 140, top: 140, width: 16, height: 16, fill: "#d4a843", angle: 45 },
      { type: "rect", originX: "center", originY: "center", left: 940, top: 140, width: 16, height: 16, fill: "#d4a843", angle: 45 },
      { type: "rect", originX: "center", originY: "center", left: 140, top: 940, width: 16, height: 16, fill: "#d4a843", angle: 45 },
      { type: "rect", originX: "center", originY: "center", left: 940, top: 940, width: 16, height: 16, fill: "#d4a843", angle: 45 },
      makeText("EID", {
        top: 400,
        fontSize: 140,
        fontFamily: "Playfair Display",
        fill: "#d4a843",
        fontWeight: "bold",
        charSpacing: 400,
      }),
      makeText("MUBARAK", {
        top: 530,
        fontSize: 60,
        fontFamily: "Poppins",
        fill: "#ffffff",
        fontWeight: "300",
        charSpacing: 600,
      }),
      makeLine({ top: 610, width: 400, fill: "#d4a843", opacity: 0.4 }),
      makeText("Wishing you a blessed celebration\nfilled with joy and prosperity", {
        top: 700,
        fontSize: 22,
        fontFamily: "Poppins",
        fill: "#888888",
      }),
    ],
  };
}

export function buildRamadanCountdownTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#0d1f2d"),
      // Gradient-like layered circles for moon
      makeCircle({ left: 540, top: 260, radius: 100, fill: "#1a3a4d", stroke: "#d4a843", strokeWidth: 2 }),
      makeCircle({ left: 570, top: 240, radius: 85, fill: "#0d1f2d", stroke: "" }),
      // Stars
      makeCircle({ left: 300, top: 180, radius: 3, fill: "#d4a843", stroke: "", opacity: 0.8 }),
      makeCircle({ left: 780, top: 200, radius: 4, fill: "#d4a843", stroke: "", opacity: 0.6 }),
      makeCircle({ left: 400, top: 120, radius: 2, fill: "#d4a843", stroke: "", opacity: 0.7 }),
      makeCircle({ left: 700, top: 160, radius: 3, fill: "#d4a843", stroke: "", opacity: 0.5 }),
      makeText("Ramadan", {
        top: 440,
        fontSize: 90,
        fontFamily: "Playfair Display",
        fill: "#d4a843",
        fontWeight: "bold",
      }),
      makeText("MUBARAK", {
        top: 540,
        fontSize: 44,
        fontFamily: "Poppins",
        fill: "#ffffff",
        fontWeight: "300",
        charSpacing: 500,
      }),
      makeLine({ top: 610, width: 300, fill: "#d4a843", opacity: 0.4 }),
      makeText("A month of blessings, mercy\nand forgiveness awaits", {
        top: 700,
        fontSize: 24,
        fontFamily: "Poppins",
        fill: "#6a8a9a",
      }),
    ],
  };
}

export function buildMinimalDuaTemplate() {
  return {
    version: "5.3.0",
    objects: [
      makeArtboard("#faf8f5"),
      // Subtle decorative elements
      makeCircle({ top: 200, radius: 8, fill: "#0d3320", stroke: "", opacity: 0.2 }),
      makeCircle({ top: 200, left: 510, radius: 4, fill: "#d4a843", stroke: "", opacity: 0.3 }),
      makeCircle({ top: 200, left: 570, radius: 4, fill: "#d4a843", stroke: "", opacity: 0.3 }),
      makeText("\u0628\u0650\u0633\u0645\u0650 \u0627\u0644\u0644\u0647\u0650 \u0627\u0644\u0631\u0651\u064E\u062D\u0645\u0670\u0646\u0650 \u0627\u0644\u0631\u0651\u064E\u062D\u064A\u0645\u0650", {
        top: 350,
        fontSize: 56,
        fontFamily: "Amiri",
        fill: "#0d3320",
      }),
      makeText("In the name of Allah,\nthe Most Gracious, the Most Merciful", {
        top: 480,
        fontSize: 26,
        fontFamily: "Playfair Display",
        fill: "#4a6a5a",
      }),
      makeLine({ top: 570, width: 200, fill: "#d4a843" }),
      makeText("May Allah bless you and\nyour family always", {
        top: 660,
        fontSize: 28,
        fontFamily: "Poppins",
        fill: "#6a7a6a",
      }),
      // Bottom decoration
      makeCircle({ top: 850, radius: 6, fill: "#d4a843", stroke: "", opacity: 0.3 }),
    ],
  };
}
