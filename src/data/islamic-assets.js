// All SVGs use currentColor for easy recoloring via ApplyColor

export const ASSET_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "crescents", label: "Crescents" },
  { id: "mosques", label: "Mosques" },
  { id: "lanterns", label: "Lanterns" },
  { id: "patterns", label: "Patterns" },
  { id: "frames", label: "Frames" },
  { id: "stars", label: "Stars" },
  { id: "calligraphy", label: "Text Art" },
];

export const islamicAssets = [
  // --- Crescents & Stars ---
  {
    id: "crescent-1",
    name: "Crescent Moon",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M60 5C33.5 5 12 26.5 12 53s21.5 48 48 48c8.5 0 16.5-2.2 23.4-6.1C74.8 88.3 68 78 68 66c0-18.8 12.7-34.6 30-39.4C91.8 13.8 77.2 5 60 5z"/></svg>`,
  },
  {
    id: "crescent-star",
    name: "Crescent & Star",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M45 8C23.5 8 6 25.5 6 47s17.5 39 39 39c6.9 0 13.4-1.8 19-5C57 75.6 52 67 52 57c0-15.3 10.3-28.2 24.4-32.1C70.7 14.2 58.7 8 45 8z"/><path d="M80 20l3.1 9.5H93l-8 5.8 3.1 9.5L80 39l-8.1 5.8 3.1-9.5-8-5.8h9.9z"/></svg>`,
  },
  {
    id: "crescent-thin",
    name: "Thin Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M55 5C30.2 5 10 25.2 10 50s20.2 45 45 45c10 0 19.3-3.3 26.8-8.8C70.5 80.5 62 68 62 53.5c0-17 10.8-31.5 25.9-37C80.2 9.7 68.2 5 55 5z"/></svg>`,
  },
  {
    id: "crescent-ornate",
    name: "Ornate Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5C27.9 5 10 22.9 10 45c0 22.1 17.9 40 40 40 7.1 0 13.7-1.8 19.5-5.1-8-5.7-13.5-14.7-13.5-25 0-12.6 7.6-23.4 18.5-28.1C68.2 15.2 59.7 5 50 5z"/><circle cx="75" cy="18" r="3"/><circle cx="85" cy="28" r="2"/><circle cx="88" cy="42" r="2.5"/><circle cx="83" cy="55" r="2"/><circle cx="75" cy="65" r="3"/></svg>`,
  },
  {
    id: "crescent-hanging",
    name: "Hanging Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 120" fill="currentColor"><line x1="40" y1="0" x2="40" y2="30" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="32" r="3"/><path d="M55 45C55 30 45 25 35 30s-15 18-5 28 20 12 25 2c2-4 2-9 0-15z"/><path d="M38 90l2 8 2-8z"/></svg>`,
  },

  // --- Mosques ---
  {
    id: "mosque-1",
    name: "Mosque Silhouette",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" fill="currentColor"><path d="M60 5c-8 0-15 12-15 25h30C75 17 68 5 60 5zM10 40h100v35H10z"/><rect x="25" y="35" width="6" height="40"/><rect x="89" y="35" width="6" height="40"/><rect x="55" y="50" width="10" height="25" rx="5"/><path d="M20 40l-8 0v35h8z M100 40l8 0v35h-8z"/><rect x="14" y="20" width="4" height="20"/><rect x="102" y="20" width="4" height="20"/><circle cx="16" cy="18" r="4"/><circle cx="104" cy="18" r="4"/></svg>`,
  },
  {
    id: "mosque-dome",
    name: "Mosque Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80" fill="currentColor"><path d="M50 10c-20 0-35 18-35 35v30h70V45c0-17-15-35-35-35z"/><rect x="47" y="2" width="6" height="12"/><circle cx="50" cy="2" r="4"/><rect x="20" y="55" width="12" height="20" rx="6"/><rect x="68" y="55" width="12" height="20" rx="6"/><rect x="44" y="50" width="12" height="25" rx="6"/></svg>`,
  },
  {
    id: "minaret",
    name: "Minaret",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 120" fill="currentColor"><rect x="14" y="30" width="12" height="85"/><path d="M20 5l-10 25h20z"/><rect x="12" y="50" width="16" height="4" rx="2"/><rect x="12" y="70" width="16" height="4" rx="2"/><rect x="10" y="110" width="20" height="5"/><circle cx="20" cy="5" r="3"/></svg>`,
  },
  {
    id: "mosque-skyline",
    name: "Mosque Skyline",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80" fill="currentColor"><rect x="0" y="50" width="200" height="30"/><path d="M50 20c-12 0-20 12-20 30h40c0-18-8-30-20-30z"/><rect x="48" y="12" width="4" height="12"/><circle cx="50" cy="10" r="3"/><path d="M120 25c-10 0-18 10-18 25h36c0-15-8-25-18-25z"/><rect x="118" y="18" width="4" height="10"/><circle cx="120" cy="16" r="3"/><rect x="15" y="30" width="4" height="20"/><circle cx="17" cy="28" r="3"/><rect x="85" y="35" width="3" height="15"/><circle cx="86.5" cy="33" r="2.5"/><rect x="160" y="35" width="3" height="15"/><circle cx="161.5" cy="33" r="2.5"/><path d="M170 30c-8 0-14 8-14 20h28c0-12-6-20-14-20z"/></svg>`,
  },

  // --- Lanterns ---
  {
    id: "lantern-1",
    name: "Hanging Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100" fill="currentColor"><line x1="30" y1="0" x2="30" y2="15" stroke="currentColor" stroke-width="2"/><path d="M20 15h20l5 10H15z"/><rect x="15" y="25" width="30" height="45" rx="5"/><path d="M15 70h30l-5 15H20z"/><rect x="25" y="85" width="10" height="5" rx="2"/><rect x="22" y="35" width="16" height="3" rx="1.5"/><rect x="22" y="48" width="16" height="3" rx="1.5"/><rect x="22" y="61" width="16" height="3" rx="1.5"/></svg>`,
  },
  {
    id: "lantern-ornate",
    name: "Ornate Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 110" fill="currentColor"><path d="M30 0v12"/><circle cx="30" cy="14" r="4"/><path d="M18 18h24c3 0 5 4 5 8v50c0 6-4 12-10 15h-14c-6-3-10-9-10-15V26c0-4 2-8 5-8z"/><ellipse cx="30" cy="95" rx="8" ry="4"/><rect x="26" y="91" width="8" height="6" rx="2"/><path d="M23 30h14M23 42h14M23 54h14M23 66h14" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-simple",
    name: "Simple Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 90" fill="currentColor"><line x1="25" y1="0" x2="25" y2="10" stroke="currentColor" stroke-width="2"/><rect x="10" y="10" width="30" height="8" rx="3"/><rect x="12" y="18" width="26" height="50" rx="4"/><rect x="10" y="68" width="30" height="8" rx="3"/><circle cx="25" cy="43" r="8" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  },
  {
    id: "lantern-pair",
    name: "Lantern Pair",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 90" fill="currentColor"><line x1="25" y1="0" x2="25" y2="12" stroke="currentColor" stroke-width="1.5"/><rect x="15" y="12" width="20" height="6" rx="2"/><rect x="17" y="18" width="16" height="45" rx="3"/><rect x="15" y="63" width="20" height="6" rx="2"/><path d="M23 28h4M23 38h4M23 48h4" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.3"/><line x1="75" y1="0" x2="75" y2="12" stroke="currentColor" stroke-width="1.5"/><rect x="65" y="12" width="20" height="6" rx="2"/><rect x="67" y="18" width="16" height="45" rx="3"/><rect x="65" y="63" width="20" height="6" rx="2"/><path d="M73 28h4M73 38h4M73 48h4" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.3"/></svg>`,
  },

  // --- Geometric Patterns ---
  {
    id: "pattern-star-8",
    name: "8-Point Star",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,5 61,35 95,35 68,55 79,85 50,68 21,85 32,55 5,35 39,35"/></svg>`,
  },
  {
    id: "pattern-hexagon",
    name: "Islamic Hexagon",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5"/><polygon points="50,20 78,35 78,65 50,80 22,65 22,35"/><line x1="50" y1="5" x2="50" y2="20"/><line x1="93" y1="27.5" x2="78" y2="35"/><line x1="93" y1="72.5" x2="78" y2="65"/><line x1="50" y1="95" x2="50" y2="80"/><line x1="7" y1="72.5" x2="22" y2="65"/><line x1="7" y1="27.5" x2="22" y2="35"/></svg>`,
  },
  {
    id: "pattern-border",
    name: "Geometric Border",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 40" fill="currentColor"><path d="M0 20L10 10l10 10-10 10zM20 20l10-10 10 10-10 10zM40 20l10-10 10 10-10 10zM60 20l10-10 10 10-10 10zM80 20l10-10 10 10-10 10zM100 20l10-10 10 10-10 10zM120 20l10-10 10 10-10 10zM140 20l10-10 10 10-10 10zM160 20l10-10 10 10-10 10zM180 20l10-10 10 10-10 10z"/></svg>`,
  },
  {
    id: "pattern-arabesque",
    name: "Arabesque Tile",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="20"/><circle cx="50" cy="50" r="10"/><line x1="50" y1="10" x2="50" y2="90"/><line x1="10" y1="50" x2="90" y2="50"/><line x1="21.7" y1="21.7" x2="78.3" y2="78.3"/><line x1="78.3" y1="21.7" x2="21.7" y2="78.3"/></svg>`,
  },
  {
    id: "pattern-interlace",
    name: "Interlace Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 50 Q30 20 50 50 Q70 80 90 50"/><path d="M10 50 Q30 80 50 50 Q70 20 90 50"/><path d="M50 10 Q20 30 50 50 Q80 70 50 90"/><path d="M50 10 Q80 30 50 50 Q20 70 50 90"/></svg>`,
  },

  // --- Frames & Ornaments ---
  {
    id: "frame-arch",
    name: "Arch Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130" fill="none" stroke="currentColor" stroke-width="3"><path d="M10 130V50c0-22 18-40 40-40s40 18 40 40v80"/><path d="M20 130V55c0-16.5 13.5-30 30-30s30 13.5 30 30v75"/></svg>`,
  },
  {
    id: "frame-ornate",
    name: "Ornate Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><rect x="10" y="10" width="100" height="100" rx="5"/><rect x="18" y="18" width="84" height="84" rx="3"/><circle cx="10" cy="10" r="4" fill="currentColor"/><circle cx="110" cy="10" r="4" fill="currentColor"/><circle cx="10" cy="110" r="4" fill="currentColor"/><circle cx="110" cy="110" r="4" fill="currentColor"/><circle cx="60" cy="10" r="3" fill="currentColor"/><circle cx="60" cy="110" r="3" fill="currentColor"/><circle cx="10" cy="60" r="3" fill="currentColor"/><circle cx="110" cy="60" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "frame-pointed-arch",
    name: "Pointed Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" fill="none" stroke="currentColor" stroke-width="3"><path d="M10 140V60Q10 10 50 5Q90 10 90 60v80"/><path d="M20 140V62Q20 20 50 15Q80 20 80 62v78"/></svg>`,
  },
  {
    id: "frame-diamond",
    name: "Diamond Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="50,5 95,50 50,95 5,50"/><polygon points="50,15 85,50 50,85 15,50"/><circle cx="50" cy="5" r="3" fill="currentColor"/><circle cx="95" cy="50" r="3" fill="currentColor"/><circle cx="50" cy="95" r="3" fill="currentColor"/><circle cx="5" cy="50" r="3" fill="currentColor"/></svg>`,
  },

  // --- Stars & Decor ---
  {
    id: "star-6pt",
    name: "6-Point Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,5 61,37 95,37 68,58 79,90 50,72 21,90 32,58 5,37 39,37"/></svg>`,
  },
  {
    id: "star-islamic",
    name: "Islamic Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,2 58,35 92,20 70,50 92,80 58,65 50,98 42,65 8,80 30,50 8,20 42,35"/></svg>`,
  },
  {
    id: "star-burst",
    name: "Star Burst",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,0 54,40 90,10 60,44 100,50 60,56 90,90 54,60 50,100 46,60 10,90 40,56 0,50 40,44 10,10 46,40"/></svg>`,
  },
  {
    id: "sparkle",
    name: "Sparkle",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0C52 38 62 48 100 50 62 52 52 62 50 100 48 62 38 52 0 50 38 48 48 38 50 0z"/></svg>`,
  },
  {
    id: "star-cluster",
    name: "Star Cluster",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 10C51 22 28 23 50 35 22 28 23 22 35 50 10 48 48 38 10 50z" transform="translate(0,0) scale(0.5)"/><path d="M50 10C51 22 28 23 50 35 22 28 23 22 35 50 10 48 48 38 10 50z" transform="translate(50,10) scale(0.35)"/><path d="M50 10C51 22 28 23 50 35 22 28 23 22 35 50 10 48 48 38 10 50z" transform="translate(20,50) scale(0.4)"/><circle cx="80" cy="75" r="3"/><circle cx="65" cy="85" r="2"/><circle cx="90" cy="60" r="2.5"/></svg>`,
  },

  // --- Calligraphy / Text Art ---
  {
    id: "bismillah-simple",
    name: "Bismillah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60" fill="currentColor"><text x="100" y="45" text-anchor="middle" font-family="serif" font-size="36" font-style="italic">Bismillah</text></svg>`,
  },
  {
    id: "divider-ornate",
    name: "Ornate Divider",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 30" fill="currentColor"><line x1="10" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="15" r="6"/><circle cx="100" cy="15" r="3" fill="none" stroke="currentColor" stroke-width="1"/><line x1="120" y1="15" x2="190" y2="15" stroke="currentColor" stroke-width="1"/><circle cx="85" cy="15" r="2"/><circle cx="115" cy="15" r="2"/></svg>`,
  },
  {
    id: "dua-hands",
    name: "Dua Hands",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M30 80 C30 50 25 35 35 20"/><path d="M35 20 C38 15 42 15 42 22 L42 45"/><path d="M42 22 C42 15 48 14 48 22 L48 42"/><path d="M48 22 C48 14 54 14 54 22 L54 42"/><path d="M54 25 C54 18 59 18 59 25 L59 40"/><path d="M70 80 C70 50 75 35 65 20"/><path d="M65 20 C62 15 58 15 58 22 L58 45"/></svg>`,
  },
  {
    id: "tasbih",
    name: "Tasbih Beads",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100" fill="currentColor"><circle cx="40" cy="15" r="5"/><circle cx="28" cy="22" r="5"/><circle cx="20" cy="34" r="5"/><circle cx="16" cy="48" r="5"/><circle cx="18" cy="62" r="5"/><circle cx="26" cy="74" r="5"/><circle cx="40" cy="80" r="5"/><circle cx="54" cy="74" r="5"/><circle cx="62" cy="62" r="5"/><circle cx="64" cy="48" r="5"/><circle cx="60" cy="34" r="5"/><circle cx="52" cy="22" r="5"/><ellipse cx="40" cy="92" rx="6" ry="4"/><line x1="40" y1="85" x2="40" y2="88" stroke="currentColor" stroke-width="2"/></svg>`,
  },
  {
    id: "quran-book",
    name: "Quran Book",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80" fill="currentColor"><path d="M50 15 C50 15 25 10 10 12 L10 70 C25 68 50 72 50 72 C50 72 75 68 90 70 L90 12 C75 10 50 15 50 15z" fill="none" stroke="currentColor" stroke-width="3"/><line x1="50" y1="15" x2="50" y2="72" stroke="currentColor" stroke-width="2"/><path d="M25 28h15M25 38h15M25 48h15" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.4"/><path d="M60 28h15M60 38h15M60 48h15" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.4"/></svg>`,
  },
];
