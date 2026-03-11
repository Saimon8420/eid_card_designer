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
  { id: "borders", label: "Borders" },
  { id: "ornaments", label: "Ornaments" },
  { id: "illustrations", label: "Illustrations" },
];

export const islamicAssets = [
  // ============================================================
  // --- CRESCENTS (15 items) ---
  // ============================================================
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
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="20" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="22" r="3"/><path d="M62 40C62 28 54 24 46 28s-12 15-4 23 16 10 20 2c2-4 2-8 0-13z"/><path d="M48 72l2 6 2-6z"/></svg>`,
  },
  {
    id: "crescent-double",
    name: "Double Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M40 10C22 10 8 24 8 42s14 32 32 32c5 0 10-1 14-3.5-6-5-10-12.5-10-21s4-16 10-21c-4-2.5-9-3.5-14-3.5z"/><path d="M65 30C52 30 42 40 42 53s10 23 23 23c3.5 0 7-.8 10-2.3-4.3-3.6-7-9-7-15.2s2.7-11.6 7-15.2c-3-1.5-6.5-2.3-10-2.3z"/></svg>`,
  },
  {
    id: "crescent-with-mosque",
    name: "Crescent Over Dome",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M55 5C43 5 35 13 38 19c-8 2-6 10-6 10s6-4 12-2c-3 3-2 8-2 8s4-3 9-2c3 .6 4 3 4 3s1-2.4 4-3c5-1 9 2 9 2s1-5-2-8c6-2 12 2 12 2s2-8-6-10c3-6-5-14-17-14z"/><path d="M50 40c-18 0-30 14-30 28v30h60V68c0-14-12-28-30-28z"/><rect x="46" y="75" width="8" height="23" rx="4"/></svg>`,
  },
  {
    id: "crescent-waning",
    name: "Waning Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5c-24.9 0-45 20.1-45 45s20.1 45 45 45c-15-10-25-27-25-45S35 15 50 5z"/></svg>`,
  },
  {
    id: "crescent-thick",
    name: "Thick Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 2C24 2 3 23 3 50s21 48 47 48c-12-12-18-28-18-48S38 14 50 2z"/></svg>`,
  },
  {
    id: "crescent-dotted",
    name: "Dotted Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M55 8C32 8 14 26 14 50s18 42 41 42c8 0 16-2.5 22-6.5C69 80 64 70 64 58c0-15 8-28 20-34C78 14 67 8 55 8z" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 4"/><circle cx="75" cy="18" r="2.5"/><circle cx="82" cy="30" r="2"/><circle cx="85" cy="44" r="2"/><circle cx="82" cy="58" r="2"/><circle cx="75" cy="70" r="2.5"/></svg>`,
  },
  {
    id: "crescent-3stars",
    name: "Crescent & 3 Stars",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M42 10C22 10 6 26 6 46s16 36 36 36c6 0 12-1.5 17-4.5C52 72 47 63 47 52c0-14 9-26 22-30C63 14 53 10 42 10z"/><polygon points="78,15 80,21 86,21 81,25 83,31 78,27 73,31 75,25 70,21 76,21"/><polygon points="90,38 92,44 98,44 93,48 95,54 90,50 85,54 87,48 82,44 88,44"/><polygon points="82,62 84,68 90,68 85,72 87,78 82,74 77,78 79,72 74,68 80,68"/></svg>`,
  },
  {
    id: "crescent-filled-large",
    name: "Bold Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50c-8-14-12-30-12-50S42 14 50 0z"/></svg>`,
  },
  {
    id: "crescent-ring",
    name: "Crescent Ring",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="40"/><path d="M55 15C38 15 25 28 25 50s13 35 30 35c-10-8-15-20-15-35s5-27 15-35z" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    id: "crescent-star-large",
    name: "Large Star Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M38 8C18 8 2 24 2 44s16 36 36 36c6 0 12-1.5 17-4C48 71 43 62 43 51c0-14 9-25 22-30C59 13 49 8 38 8z"/><polygon points="75,20 80,35 95,35 83,45 87,60 75,50 63,60 67,45 55,35 70,35"/></svg>`,
  },
  {
    id: "crescent-eclipse",
    name: "Eclipse Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 8C28 8 10 26 10 50s18 42 40 42c-14-10-22-26-22-42S36 18 50 8z"/></svg>`,
  },

  // ============================================================
  // --- MOSQUES (15 items) ---
  // ============================================================
  {
    id: "mosque-1",
    name: "Mosque Silhouette",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 8c-8 0-14 10-14 22h28C64 18 58 8 50 8z"/><rect x="8" y="38" width="84" height="28"/><rect x="22" y="32" width="5" height="34"/><rect x="73" y="32" width="5" height="34"/><rect x="45" y="45" width="10" height="21" rx="5"/><rect x="12" y="20" width="3.5" height="18"/><rect x="84.5" y="20" width="3.5" height="18"/><circle cx="13.7" cy="18" r="3.5"/><circle cx="86.3" cy="18" r="3.5"/><rect x="0" y="66" width="100" height="6"/></svg>`,
  },
  {
    id: "mosque-dome",
    name: "Mosque Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 15c-20 0-35 16-35 32v28h70V47c0-16-15-32-35-32z"/><rect x="47" y="5" width="6" height="14"/><circle cx="50" cy="5" r="4"/><rect x="20" y="58" width="12" height="17" rx="6"/><rect x="68" y="58" width="12" height="17" rx="6"/><rect x="44" y="52" width="12" height="23" rx="6"/><rect x="0" y="75" width="100" height="6"/></svg>`,
  },
  {
    id: "minaret",
    name: "Minaret",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="38" y="25" width="24" height="70"/><path d="M50 5L32 25h36z"/><rect x="35" y="45" width="30" height="4" rx="2"/><rect x="35" y="62" width="30" height="4" rx="2"/><rect x="32" y="92" width="36" height="5"/><circle cx="50" cy="5" r="4"/></svg>`,
  },
  {
    id: "mosque-skyline",
    name: "Mosque Skyline",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="0" y="65" width="100" height="35"/><path d="M30 35c-8 0-14 10-14 22h28c0-12-6-22-14-22z"/><rect x="28" y="28" width="4" height="10"/><circle cx="30" cy="26" r="3"/><path d="M70 40c-7 0-12 8-12 18h24c0-10-5-18-12-18z"/><rect x="68" y="34" width="4" height="8"/><circle cx="70" cy="32" r="2.5"/><rect x="8" y="48" width="3" height="17"/><circle cx="9.5" cy="46" r="2.5"/><rect x="88" y="50" width="3" height="15"/><circle cx="89.5" cy="48" r="2.5"/></svg>`,
  },
  {
    id: "mosque-twin-minaret",
    name: "Twin Minaret Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 20c-15 0-26 12-26 25v30h52V45c0-13-11-25-26-25z"/><rect x="46" y="10" width="8" height="14"/><circle cx="50" cy="10" r="5"/><rect x="44" y="55" width="12" height="20" rx="6"/><rect x="8" y="30" width="10" height="45"/><path d="M13 15L5 30h16z"/><circle cx="13" cy="14" r="3"/><rect x="82" y="30" width="10" height="45"/><path d="M87 15L79 30h16z"/><circle cx="87" cy="14" r="3"/><rect x="0" y="75" width="100" height="6"/></svg>`,
  },
  {
    id: "mosque-simple-dome",
    name: "Simple Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 20c-22 0-40 15-40 35v20h80V55c0-20-18-35-40-35z"/><rect x="46" y="8" width="8" height="16"/><path d="M50 8l-4-6h8z"/><rect x="42" y="60" width="16" height="15" rx="8"/></svg>`,
  },
  {
    id: "mosque-3dome",
    name: "Three Dome Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="5" y="60" width="90" height="15"/><path d="M50 22c-12 0-20 10-20 22h40c0-12-8-22-20-22z"/><rect x="48" y="14" width="4" height="10"/><circle cx="50" cy="13" r="3"/><path d="M22 35c-8 0-13 8-13 16h26c0-8-5-16-13-16z"/><rect x="20.5" y="30" width="3" height="7"/><circle cx="22" cy="29" r="2"/><path d="M78 35c-8 0-13 8-13 16h26c0-8-5-16-13-16z"/><rect x="76.5" y="30" width="3" height="7"/><circle cx="78" cy="29" r="2"/><rect x="0" y="75" width="100" height="6"/></svg>`,
  },
  {
    id: "mosque-window",
    name: "Mosque Window",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M15 95V40c0-18 16-32 35-32s35 14 35 32v55"/><path d="M25 95V45c0-14 11-25 25-25s25 11 25 25v50"/><line x1="50" y1="20" x2="50" y2="95"/><path d="M25 60h50" /><circle cx="50" cy="35" r="6" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    id: "mosque-gate",
    name: "Mosque Gate",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="5" y="20" width="90" height="75"/><path d="M50 30c-14 0-24 12-24 25v40h48V55c0-13-10-25-24-25z" fill="none" stroke="currentColor" stroke-width="4"/><path d="M50 35c-10 0-18 9-18 19v41h36V54c0-10-8-19-18-19z" fill="none" stroke="currentColor" stroke-width="2"/><rect x="25" y="10" width="50" height="10" rx="3"/><rect x="46" y="2" width="8" height="12"/><circle cx="50" cy="2" r="4"/></svg>`,
  },
  {
    id: "mosque-crescent-top",
    name: "Mosque with Crescent",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 25c-18 0-32 13-32 28v22h64V53c0-15-14-28-32-28z"/><rect x="46" y="60" width="8" height="15" rx="4"/><rect x="10" y="75" width="80" height="6"/><rect x="47" y="15" width="6" height="12"/><path d="M53 5c-4 0-7 3-7 7 3 0 5.5-1.5 6.5-4 .5 1.5 2 2.5 3.5 2.5C56 7.5 54.8 5 53 5z"/></svg>`,
  },
  {
    id: "minaret-tall",
    name: "Tall Minaret",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="40" y="20" width="20" height="75"/><path d="M50 3L36 20h28z"/><circle cx="50" cy="3" r="3.5"/><rect x="37" y="38" width="26" height="3" rx="1.5"/><rect x="37" y="52" width="26" height="3" rx="1.5"/><rect x="37" y="66" width="26" height="3" rx="1.5"/><rect x="35" y="92" width="30" height="5" rx="2"/><rect x="46" y="78" width="8" height="14" rx="4"/></svg>`,
  },
  {
    id: "mosque-panorama",
    name: "Mosque Panorama",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="0" y="72" width="100" height="28"/><path d="M50 30c-12 0-22 10-22 22h44c0-12-10-22-22-22z"/><rect x="48" y="22" width="4" height="10"/><circle cx="50" cy="20" r="3"/><rect x="5" y="45" width="6" height="27"/><path d="M8 35l-5 10h10z"/><circle cx="8" cy="33" r="2.5"/><rect x="89" y="45" width="6" height="27"/><path d="M92 35l-5 10h10z"/><circle cx="92" cy="33" r="2.5"/><path d="M22 50c-5 0-9 5-9 12h18c0-7-4-12-9-12z"/><path d="M78 50c-5 0-9 5-9 12h18c0-7-4-12-9-12z"/></svg>`,
  },
  {
    id: "mosque-ornate-dome",
    name: "Ornate Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 18c-22 0-38 15-38 32v25h76V50c0-17-16-32-38-32z"/><rect x="47" y="8" width="6" height="14"/><circle cx="50" cy="7" r="4"/><rect x="44" y="55" width="12" height="20" rx="6"/><rect x="22" y="58" width="8" height="17" rx="4"/><rect x="70" y="58" width="8" height="17" rx="4"/><path d="M16 50h4M80 50h4M25 35h3M72 35h3" stroke="currentColor" stroke-width="2"/><rect x="5" y="75" width="90" height="6"/></svg>`,
  },
  {
    id: "mosque-single-tower",
    name: "Single Tower Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="20" y="50" width="60" height="25"/><path d="M50 28c-14 0-25 10-25 22h50c0-12-11-22-25-22z"/><rect x="47" y="18" width="6" height="12"/><circle cx="50" cy="17" r="4"/><rect x="44" y="58" width="12" height="17" rx="6"/><rect x="78" y="25" width="8" height="50"/><path d="M82 12L75 25h14z"/><circle cx="82" cy="11" r="3"/><rect x="15" y="75" width="70" height="6"/></svg>`,
  },
  {
    id: "mosque-flat-roof",
    name: "Flat Roof Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="10" y="40" width="80" height="35"/><rect x="8" y="36" width="84" height="6" rx="2"/><path d="M50 20c-10 0-18 8-18 16h36c0-8-8-16-18-16z"/><rect x="48" y="12" width="4" height="10"/><circle cx="50" cy="11" r="3"/><rect x="44" y="55" width="12" height="20" rx="6"/><rect x="20" y="55" width="8" height="12" rx="4"/><rect x="72" y="55" width="8" height="12" rx="4"/><rect x="5" y="75" width="90" height="6"/></svg>`,
  },

  // ============================================================
  // --- LANTERNS (15 items) ---
  // ============================================================
  {
    id: "lantern-1",
    name: "Hanging Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><path d="M38 12h24l4 8H34z"/><rect x="34" y="20" width="32" height="48" rx="5"/><path d="M34 68h32l-5 16H39z"/><rect x="44" y="84" width="12" height="5" rx="2"/><rect x="40" y="30" width="20" height="3" rx="1.5"/><rect x="40" y="44" width="20" height="3" rx="1.5"/><rect x="40" y="58" width="20" height="3" rx="1.5"/></svg>`,
  },
  {
    id: "lantern-ornate",
    name: "Ornate Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="12" r="4"/><path d="M36 16h28c3 0 5 4 5 8v42c0 6-4 10-8 13H39c-4-3-8-7-8-13V24c0-4 2-8 5-8z"/><ellipse cx="50" cy="84" rx="8" ry="4"/><rect x="46" y="80" width="8" height="5" rx="2"/><path d="M42 28h16M42 40h16M42 52h16M42 64h16" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-simple",
    name: "Simple Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><rect x="30" y="10" width="40" height="8" rx="3"/><rect x="32" y="18" width="36" height="52" rx="4"/><rect x="30" y="70" width="40" height="8" rx="3"/><circle cx="50" cy="44" r="10" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
  },
  {
    id: "lantern-pair",
    name: "Lantern Pair",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="28" y1="0" x2="28" y2="10" stroke="currentColor" stroke-width="1.5"/><rect x="18" y="10" width="20" height="5" rx="2"/><rect x="20" y="15" width="16" height="42" rx="3"/><rect x="18" y="57" width="20" height="5" rx="2"/><path d="M26 24h4M26 34h4M26 44h4" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.3"/><line x1="72" y1="0" x2="72" y2="10" stroke="currentColor" stroke-width="1.5"/><rect x="62" y="10" width="20" height="5" rx="2"/><rect x="64" y="15" width="16" height="42" rx="3"/><rect x="62" y="57" width="20" height="5" rx="2"/><path d="M70 24h4M70 34h4M70 44h4" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-round",
    name: "Round Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><rect x="40" y="12" width="20" height="6" rx="3"/><ellipse cx="50" cy="50" rx="22" ry="30"/><rect x="40" y="78" width="20" height="6" rx="3"/><path d="M50 85l-3 8h6z"/><path d="M36 35h28M36 50h28M36 65h28" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.2"/></svg>`,
  },
  {
    id: "lantern-star-cutout",
    name: "Star Cutout Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><rect x="35" y="10" width="30" height="6" rx="2"/><rect x="37" y="16" width="26" height="55" rx="4"/><rect x="35" y="71" width="30" height="6" rx="2"/><polygon points="50,30 53,38 62,38 55,43 57,52 50,47 43,52 45,43 38,38 47,38" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: "lantern-tall",
    name: "Tall Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="8" stroke="currentColor" stroke-width="2"/><rect x="40" y="8" width="20" height="5" rx="2"/><rect x="42" y="13" width="16" height="65" rx="3"/><rect x="40" y="78" width="20" height="5" rx="2"/><path d="M50 85l-4 10h8z"/><rect x="45" y="22" width="10" height="3" rx="1"/><rect x="45" y="35" width="10" height="3" rx="1"/><rect x="45" y="48" width="10" height="3" rx="1"/><rect x="45" y="61" width="10" height="3" rx="1"/></svg>`,
  },
  {
    id: "lantern-moroccan",
    name: "Moroccan Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="12" r="3"/><path d="M38 18h24l6 12-6 30 6 12H32l6-12-6-30z"/><rect x="44" y="72" width="12" height="5" rx="2"/><path d="M50 78l-3 10h6z"/><circle cx="50" cy="38" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M44 50h12" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-diamond",
    name: "Diamond Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="15" stroke="currentColor" stroke-width="2"/><rect x="42" y="15" width="16" height="5" rx="2"/><polygon points="50,22 70,50 50,78 30,50"/><rect x="42" y="78" width="16" height="5" rx="2"/><path d="M50 84l-3 8h6z"/><polygon points="50,32 60,50 50,68 40,50" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-classic",
    name: "Classic Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M48 0v10h4V0z"/><path d="M42 10h16c2 0 3 1 3 3v2H39v-2c0-2 1-3 3-3z"/><path d="M39 15h22v4H39z"/><path d="M35 19h30c0 0 3 18 3 30s-3 22-3 22H35s-3-10-3-22 3-30 3-30z"/><path d="M39 71h22v4H39z"/><path d="M42 75h16c0 0-2 8-8 12-6-4-8-12-8-12z"/><path d="M42 30h16M42 42h16M42 54h16" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.25"/></svg>`,
  },
  {
    id: "lantern-hanging-chain",
    name: "Chain Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="4" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="38" y="20" width="24" height="6" rx="3"/><path d="M40 26c0 0-5 12-5 24s5 18 5 18h20c0 0 5-6 5-18s-5-24-5-24z"/><rect x="38" y="68" width="24" height="6" rx="3"/><path d="M46 74h8v6l-4 6-4-6z"/></svg>`,
  },
  {
    id: "lantern-3-hanging",
    name: "Three Lanterns",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="20" y1="0" x2="20" y2="18" stroke="currentColor" stroke-width="1.5"/><rect x="14" y="18" width="12" height="35" rx="3"/><rect x="12" y="53" width="16" height="4" rx="2"/><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="1.5"/><rect x="42" y="10" width="16" height="45" rx="4"/><rect x="40" y="55" width="20" height="5" rx="2"/><line x1="80" y1="0" x2="80" y2="14" stroke="currentColor" stroke-width="1.5"/><rect x="74" y="14" width="12" height="38" rx="3"/><rect x="72" y="52" width="16" height="4" rx="2"/></svg>`,
  },
  {
    id: "lantern-candle",
    name: "Candle Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><path d="M36 12h28l2 4H34z"/><rect x="34" y="16" width="32" height="50" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M36 66h28l-2 6H38z"/><rect x="48" y="52" width="4" height="14"/><ellipse cx="50" cy="48" rx="4" ry="6" opacity="0.6"/></svg>`,
  },
  {
    id: "lantern-teardrop",
    name: "Teardrop Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="14" r="3"/><path d="M50 20c-14 2-22 18-22 35 0 14 10 22 22 24 12-2 22-10 22-24 0-17-8-33-22-35z"/><rect x="44" y="80" width="12" height="5" rx="2"/><path d="M47 86l3 7 3-7z"/></svg>`,
  },
  {
    id: "lantern-geometric",
    name: "Geometric Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><rect x="38" y="12" width="24" height="5" rx="2"/><path d="M38 17l-6 30 6 25h24l6-25-6-30z"/><rect x="38" y="72" width="24" height="5" rx="2"/><path d="M46 78h8l-4 10z"/><polygon points="50,28 58,42 50,56 42,42" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },

  // ============================================================
  // --- GEOMETRIC PATTERNS (15 items) ---
  // ============================================================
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
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M0 50L10 40l10 10-10 10zM20 50l10-10 10 10-10 10zM40 50l10-10 10 10-10 10zM60 50l10-10 10 10-10 10zM80 50l10-10 10 10-10 10z"/></svg>`,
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
  {
    id: "pattern-octagon",
    name: "Octagon Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30"/><polygon points="38,18 62,18 80,38 80,62 62,82 38,82 18,62 18,38"/><circle cx="50" cy="50" r="12"/></svg>`,
  },
  {
    id: "pattern-flower-of-life",
    name: "Flower of Life",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="50" cy="50" r="20"/><circle cx="50" cy="30" r="20"/><circle cx="50" cy="70" r="20"/><circle cx="67" cy="40" r="20"/><circle cx="33" cy="40" r="20"/><circle cx="67" cy="60" r="20"/><circle cx="33" cy="60" r="20"/></svg>`,
  },
  {
    id: "pattern-tessellation",
    name: "Tessellation",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="50,10 90,30 90,70 50,90 10,70 10,30"/><line x1="50" y1="10" x2="50" y2="90"/><line x1="10" y1="30" x2="90" y2="30"/><line x1="10" y1="70" x2="90" y2="70"/><line x1="10" y1="30" x2="50" y2="50"/><line x1="90" y1="30" x2="50" y2="50"/><line x1="10" y1="70" x2="50" y2="50"/><line x1="90" y1="70" x2="50" y2="50"/></svg>`,
  },
  {
    id: "pattern-star-12pt",
    name: "12-Point Star",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,2 55,30 75,8 62,33 95,25 72,42 98,50 72,58 95,75 62,67 75,92 55,70 50,98 45,70 25,92 38,67 5,75 28,58 2,50 28,42 5,25 38,33 25,8 45,30"/></svg>`,
  },
  {
    id: "pattern-mandala",
    name: "Simple Mandala",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="16"/><circle cx="50" cy="50" r="5" fill="currentColor"/><path d="M50 10v80M10 50h80M21 21l58 58M79 21L21 79"/><circle cx="50" cy="10" r="3" fill="currentColor"/><circle cx="50" cy="90" r="3" fill="currentColor"/><circle cx="10" cy="50" r="3" fill="currentColor"/><circle cx="90" cy="50" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-zellige",
    name: "Zellige Tile",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="5" width="90" height="90"/><polygon points="50,5 95,50 50,95 5,50"/><polygon points="50,20 80,50 50,80 20,50"/><circle cx="50" cy="50" r="10"/></svg>`,
  },
  {
    id: "pattern-muqarnas",
    name: "Muqarnas",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" opacity="0.85"><path d="M50 5 L70 25 L90 15 L80 40 L95 50 L80 60 L90 85 L70 75 L50 95 L30 75 L10 85 L20 60 L5 50 L20 40 L10 15 L30 25 Z"/></svg>`,
  },
  {
    id: "pattern-rosette",
    name: "Rosette",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="35"/><ellipse cx="50" cy="50" rx="35" ry="12" transform="rotate(0 50 50)"/><ellipse cx="50" cy="50" rx="35" ry="12" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="35" ry="12" transform="rotate(120 50 50)"/><circle cx="50" cy="50" r="8" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-square-kufic",
    name: "Square Kufic",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="10" y="10" width="15" height="15"/><rect x="35" y="10" width="15" height="15"/><rect x="75" y="10" width="15" height="15"/><rect x="10" y="35" width="15" height="15"/><rect x="55" y="35" width="15" height="15"/><rect x="75" y="35" width="15" height="15"/><rect x="10" y="55" width="15" height="30"/><rect x="35" y="55" width="15" height="15"/><rect x="35" y="75" width="55" height="15"/><rect x="75" y="55" width="15" height="15"/></svg>`,
  },
  {
    id: "pattern-girih",
    name: "Girih Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="50,5 95,30 95,70 50,95 5,70 5,30"/><polygon points="50,25 75,40 75,60 50,75 25,60 25,40"/><line x1="50" y1="5" x2="50" y2="25"/><line x1="95" y1="30" x2="75" y2="40"/><line x1="95" y1="70" x2="75" y2="60"/><line x1="50" y1="95" x2="50" y2="75"/><line x1="5" y1="70" x2="25" y2="60"/><line x1="5" y1="30" x2="25" y2="40"/><line x1="50" y1="25" x2="75" y2="40"/><line x1="75" y1="40" x2="75" y2="60"/><line x1="75" y1="60" x2="50" y2="75"/><line x1="50" y1="75" x2="25" y2="60"/><line x1="25" y1="60" x2="25" y2="40"/><line x1="25" y1="40" x2="50" y2="25"/></svg>`,
  },

  // ============================================================
  // --- FRAMES (12 items) ---
  // ============================================================
  {
    id: "frame-arch",
    name: "Arch Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M10 95V40c0-18 18-32 40-32s40 14 40 32v55"/><path d="M18 95V44c0-14 14-26 32-26s32 12 32 26v51"/></svg>`,
  },
  {
    id: "frame-ornate",
    name: "Ornate Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="84" height="84" rx="5"/><rect x="15" y="15" width="70" height="70" rx="3"/><circle cx="8" cy="8" r="4" fill="currentColor"/><circle cx="92" cy="8" r="4" fill="currentColor"/><circle cx="8" cy="92" r="4" fill="currentColor"/><circle cx="92" cy="92" r="4" fill="currentColor"/><circle cx="50" cy="8" r="3" fill="currentColor"/><circle cx="50" cy="92" r="3" fill="currentColor"/><circle cx="8" cy="50" r="3" fill="currentColor"/><circle cx="92" cy="50" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "frame-pointed-arch",
    name: "Pointed Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M10 95V50Q10 8 50 4Q90 8 90 50v45"/><path d="M18 95V52Q18 16 50 12Q82 16 82 52v43"/></svg>`,
  },
  {
    id: "frame-diamond",
    name: "Diamond Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="50,5 95,50 50,95 5,50"/><polygon points="50,15 85,50 50,85 15,50"/><circle cx="50" cy="5" r="3" fill="currentColor"/><circle cx="95" cy="50" r="3" fill="currentColor"/><circle cx="50" cy="95" r="3" fill="currentColor"/><circle cx="5" cy="50" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "frame-circle-ornate",
    name: "Circle Ornate Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="36"/><circle cx="50" cy="8" r="3" fill="currentColor"/><circle cx="50" cy="92" r="3" fill="currentColor"/><circle cx="8" cy="50" r="3" fill="currentColor"/><circle cx="92" cy="50" r="3" fill="currentColor"/><circle cx="20" cy="20" r="2.5" fill="currentColor"/><circle cx="80" cy="20" r="2.5" fill="currentColor"/><circle cx="20" cy="80" r="2.5" fill="currentColor"/><circle cx="80" cy="80" r="2.5" fill="currentColor"/></svg>`,
  },
  {
    id: "frame-keyhole",
    name: "Keyhole Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M15 95V55c0-22 16-40 35-45 19 5 35 23 35 45v40"/><path d="M15 55c0-20 16-38 35-42 19 4 35 22 35 42"/><path d="M25 95V58c0-16 11-30 25-34 14 4 25 18 25 34v37"/></svg>`,
  },
  {
    id: "frame-scallop",
    name: "Scalloped Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M50 5 C60 5 65 12 65 12 C70 5 80 5 85 12 C92 20 90 30 90 30 C97 35 95 45 95 50 C95 55 97 65 90 70 C90 70 92 80 85 88 C80 95 70 95 65 88 C65 88 60 95 50 95 C40 95 35 88 35 88 C30 95 20 95 15 88 C8 80 10 70 10 70 C3 65 5 55 5 50 C5 45 3 35 10 30 C10 30 8 20 15 12 C20 5 30 5 35 12 C35 12 40 5 50 5z"/></svg>`,
  },
  {
    id: "frame-square-islamic",
    name: "Islamic Square Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="90" height="90"/><rect x="12" y="12" width="76" height="76"/><path d="M5 5l7 7M95 5l-7 7M5 95l7-7M95 95l-7-7"/><path d="M50 5v7M50 88v7M5 50h7M88 50h7"/><rect x="20" y="20" width="60" height="60" rx="2"/></svg>`,
  },
  {
    id: "frame-star-border",
    name: "Star Border Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="10" y="10" width="80" height="80" rx="3"/><polygon points="50,5 53,13 47,13" fill="currentColor" stroke="none"/><polygon points="50,95 53,87 47,87" fill="currentColor" stroke="none"/><polygon points="5,50 13,47 13,53" fill="currentColor" stroke="none"/><polygon points="95,50 87,47 87,53" fill="currentColor" stroke="none"/><polygon points="12,12 18,16 16,18" fill="currentColor" stroke="none"/><polygon points="88,12 82,16 84,18" fill="currentColor" stroke="none"/><polygon points="12,88 18,84 16,82" fill="currentColor" stroke="none"/><polygon points="88,88 82,84 84,82" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    id: "frame-mihrab",
    name: "Mihrab Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10 95V35Q10 5 50 2Q90 5 90 35v60"/><path d="M20 95V38Q20 14 50 10Q80 14 80 38v57"/><circle cx="50" cy="30" r="5" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    id: "frame-horseshoe-arch",
    name: "Horseshoe Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M15 95V45c0-25 16-40 35-40s35 15 35 40c0 10-3 15-5 18v32"/><path d="M25 95V48c0-18 11-30 25-30s25 12 25 30c0 8-2 12-4 14v33"/></svg>`,
  },
  {
    id: "frame-double-arch",
    name: "Double Arch Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 95V45c0-22 20-38 45-40 25 2 45 18 45 40v50"/><path d="M5 95V45c0-22 20-38 45-40"/><path d="M50 5c25 2 45 18 45 40v50"/><path d="M15 95V48c0-18 16-32 35-34 19 2 35 16 35 34v47"/></svg>`,
  },

  // ============================================================
  // --- STARS & DECOR (12 items) ---
  // ============================================================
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
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M30 5C31 16 32 17 42 18 32 19 31 20 30 30 29 20 28 19 18 18 28 17 29 16 30 5z"/><path d="M70 20C71 28 72 29 80 30 72 31 71 32 70 40 69 32 68 31 60 30 68 29 69 28 70 20z" opacity="0.7"/><path d="M45 45C46 58 48 60 62 62 48 64 46 66 45 78 44 66 42 64 28 62 42 60 44 58 45 45z"/><circle cx="80" cy="65" r="3"/><circle cx="20" cy="72" r="2.5"/><circle cx="75" cy="82" r="2"/></svg>`,
  },
  {
    id: "star-5pt",
    name: "5-Point Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,5 63,38 98,38 70,60 80,95 50,73 20,95 30,60 2,38 37,38"/></svg>`,
  },
  {
    id: "star-david",
    name: "Star of David",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="50,8 90,75 10,75"/><polygon points="50,92 10,25 90,25"/></svg>`,
  },
  {
    id: "star-crescent-combo",
    name: "Star & Crescent",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,5 56,22 75,22 60,33 66,50 50,40 34,50 40,33 25,22 44,22"/><path d="M50 55c-16 0-30 10-30 22 10-6 20-8 30-8s20 2 30 8c0-12-14-22-30-22z" opacity="0.7"/></svg>`,
  },
  {
    id: "star-outline-8",
    name: "8-Point Outline",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="50,5 60,35 92,22 70,48 98,50 70,52 92,78 60,65 50,95 40,65 8,78 30,52 2,50 30,48 8,22 40,35"/></svg>`,
  },
  {
    id: "sparkle-small",
    name: "Small Sparkle",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 20C51 40 60 49 80 50 60 51 51 60 50 80 49 60 40 51 20 50 40 49 49 40 50 20z"/></svg>`,
  },
  {
    id: "star-radial",
    name: "Radial Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="8"/><path d="M50 5v15M50 80v15M5 50h15M80 50h15M17 17l11 11M72 72l11 11M83 17l-11 11M28 72l-11 11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="5" r="3"/><circle cx="50" cy="95" r="3"/><circle cx="5" cy="50" r="3"/><circle cx="95" cy="50" r="3"/></svg>`,
  },
  {
    id: "star-scattered",
    name: "Scattered Stars",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="20,8 22,14 28,14 23,18 25,24 20,20 15,24 17,18 12,14 18,14"/><polygon points="70,15 72,21 78,21 73,25 75,31 70,27 65,31 67,25 62,21 68,21"/><polygon points="45,40 47,46 53,46 48,50 50,56 45,52 40,56 42,50 37,46 43,46"/><polygon points="80,55 82,61 88,61 83,65 85,71 80,67 75,71 77,65 72,61 78,61"/><polygon points="25,65 27,71 33,71 28,75 30,81 25,77 20,81 22,75 17,71 23,71"/><circle cx="55" cy="80" r="2"/><circle cx="90" cy="35" r="1.5"/><circle cx="10" cy="42" r="1.5"/></svg>`,
  },

  // ============================================================
  // --- CALLIGRAPHY / TEXT ART (10 items) ---
  // ============================================================
  {
    id: "bismillah-simple",
    name: "Bismillah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="22" font-style="italic">Bismillah</text></svg>`,
  },
  {
    id: "divider-ornate",
    name: "Ornate Divider",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="8" y1="50" x2="38" y2="50" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="50" r="6"/><circle cx="50" cy="50" r="3" fill="none" stroke="currentColor" stroke-width="1"/><line x1="62" y1="50" x2="92" y2="50" stroke="currentColor" stroke-width="1.5"/><circle cx="40" cy="50" r="2"/><circle cx="60" cy="50" r="2"/></svg>`,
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
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="12" r="5"/><circle cx="38" cy="18" r="5"/><circle cx="29" cy="28" r="5"/><circle cx="24" cy="42" r="5"/><circle cx="25" cy="56" r="5"/><circle cx="32" cy="68" r="5"/><circle cx="50" cy="75" r="5"/><circle cx="68" cy="68" r="5"/><circle cx="75" cy="56" r="5"/><circle cx="76" cy="42" r="5"/><circle cx="71" cy="28" r="5"/><circle cx="62" cy="18" r="5"/><ellipse cx="50" cy="86" rx="6" ry="4"/><line x1="50" y1="80" x2="50" y2="82" stroke="currentColor" stroke-width="2"/></svg>`,
  },
  {
    id: "quran-book",
    name: "Quran Book",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 18 C50 18 30 14 15 16 L15 78 C30 76 50 80 50 80 C50 80 70 76 85 78 L85 16 C70 14 50 18 50 18z" fill="none" stroke="currentColor" stroke-width="3"/><line x1="50" y1="18" x2="50" y2="80" stroke="currentColor" stroke-width="2"/><path d="M28 32h14M28 42h14M28 52h14" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.4"/><path d="M58 32h14M58 42h14M58 52h14" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.4"/></svg>`,
  },
  {
    id: "allah-text",
    name: "Allah Text",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="60" text-anchor="middle" font-family="serif" font-size="36" font-weight="bold">Allah</text></svg>`,
  },
  {
    id: "eid-mubarak-text",
    name: "Eid Mubarak",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="42" text-anchor="middle" font-family="serif" font-size="18" font-weight="bold">Eid</text><text x="50" y="68" text-anchor="middle" font-family="serif" font-size="14">Mubarak</text></svg>`,
  },
  {
    id: "salam-text",
    name: "Salam",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="24" font-style="italic">Salam</text></svg>`,
  },
  {
    id: "mashallah-text",
    name: "MashAllah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="18" font-style="italic">MashAllah</text></svg>`,
  },
  {
    id: "subhanallah-text",
    name: "SubhanAllah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="16" font-style="italic">SubhanAllah</text></svg>`,
  },

  // ============================================================
  // --- BORDERS (10 items) ---
  // ============================================================
  {
    id: "border-diamond-chain",
    name: "Diamond Chain",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M5 50l10-10 10 10-10 10zM25 50l10-10 10 10-10 10zM45 50l10-10 10 10-10 10zM65 50l10-10 10 10-10 10zM85 50l10-10 10 10-10 10z"/></svg>`,
  },
  {
    id: "border-wave",
    name: "Wave Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M0 50 Q12.5 30 25 50 Q37.5 70 50 50 Q62.5 30 75 50 Q87.5 70 100 50"/><path d="M0 60 Q12.5 40 25 60 Q37.5 80 50 60 Q62.5 40 75 60 Q87.5 80 100 60"/></svg>`,
  },
  {
    id: "border-zigzag",
    name: "Zigzag Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M0 40 L10 55 L20 40 L30 55 L40 40 L50 55 L60 40 L70 55 L80 40 L90 55 L100 40"/><path d="M0 55 L10 70 L20 55 L30 70 L40 55 L50 70 L60 55 L70 70 L80 55 L90 70 L100 55"/></svg>`,
  },
  {
    id: "border-dots",
    name: "Dot Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="10" cy="45" r="4"/><circle cx="25" cy="45" r="4"/><circle cx="40" cy="45" r="4"/><circle cx="55" cy="45" r="4"/><circle cx="70" cy="45" r="4"/><circle cx="85" cy="45" r="4"/><circle cx="17.5" cy="58" r="2.5"/><circle cx="32.5" cy="58" r="2.5"/><circle cx="47.5" cy="58" r="2.5"/><circle cx="62.5" cy="58" r="2.5"/><circle cx="77.5" cy="58" r="2.5"/></svg>`,
  },
  {
    id: "border-floral",
    name: "Floral Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 50h100"/><circle cx="15" cy="50" r="8"/><circle cx="15" cy="42" r="4" fill="currentColor" stroke="none" opacity="0.5"/><circle cx="50" cy="50" r="8"/><circle cx="50" cy="42" r="4" fill="currentColor" stroke="none" opacity="0.5"/><circle cx="85" cy="50" r="8"/><circle cx="85" cy="42" r="4" fill="currentColor" stroke="none" opacity="0.5"/><path d="M23 50 Q32 42 41 50" /><path d="M58 50 Q67 42 76 50" /></svg>`,
  },
  {
    id: "border-geometric-band",
    name: "Geometric Band",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="0" y="38" width="100" height="24" rx="2"/><path d="M0 50L12 38 24 50 12 62zM24 50L36 38 48 50 36 62zM48 50L60 38 72 50 60 62zM72 50L84 38 96 50 84 62z" fill="currentColor" opacity="0.3"/></svg>`,
  },
  {
    id: "border-scroll",
    name: "Scroll Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 50 C10 35 15 35 20 50 C25 65 30 65 35 50 C40 35 45 35 50 50 C55 65 60 65 65 50 C70 35 75 35 80 50 C85 65 90 65 95 50"/></svg>`,
  },
  {
    id: "border-rope",
    name: "Rope Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 45 Q10 35 20 45 Q30 55 40 45 Q50 35 60 45 Q70 55 80 45 Q90 35 100 45"/><path d="M0 55 Q10 45 20 55 Q30 65 40 55 Q50 45 60 55 Q70 65 80 55 Q90 45 100 55"/></svg>`,
  },
  {
    id: "border-arrow",
    name: "Arrow Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M5 50l8-8v16zM20 50l8-8v16zM35 50l8-8v16zM50 50l8-8v16zM65 50l8-8v16zM80 50l8-8v16z"/></svg>`,
  },
  {
    id: "border-interlocking",
    name: "Interlocking Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="40" width="18" height="20" rx="3"/><rect x="22" y="40" width="18" height="20" rx="3"/><rect x="42" y="40" width="18" height="20" rx="3"/><rect x="62" y="40" width="18" height="20" rx="3"/><rect x="82" y="40" width="16" height="20" rx="3"/><path d="M11 40v-5h20v5M31 60v5h20v-5M51 40v-5h20v5M71 60v5h20v-5"/></svg>`,
  },

  // ============================================================
  // --- ORNAMENTS (12 items) ---
  // ============================================================
  {
    id: "ornament-corner-tl",
    name: "Corner Ornament",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 95V35C5 18 18 5 35 5h60"/><path d="M15 95V40C15 25 25 15 40 15h55"/><circle cx="5" cy="95" r="4" fill="currentColor"/><circle cx="95" cy="5" r="4" fill="currentColor"/><path d="M5 65C20 65 25 60 25 45" /><circle cx="25" cy="45" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "ornament-flourish",
    name: "Flourish",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 50 Q25 20 50 50 Q75 80 95 50"/><path d="M20 50 Q35 30 50 50 Q65 70 80 50"/><circle cx="50" cy="50" r="4" fill="currentColor"/><circle cx="5" cy="50" r="2.5" fill="currentColor"/><circle cx="95" cy="50" r="2.5" fill="currentColor"/></svg>`,
  },
  {
    id: "ornament-finial",
    name: "Finial",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><ellipse cx="50" cy="15" rx="8" ry="12"/><rect x="47" y="25" width="6" height="15"/><ellipse cx="50" cy="48" rx="15" ry="10"/><rect x="47" y="55" width="6" height="25"/><rect x="40" y="80" width="20" height="5" rx="2"/><rect x="35" y="85" width="30" height="5" rx="2"/></svg>`,
  },
  {
    id: "ornament-teardrop",
    name: "Teardrop",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 10C50 10 20 45 20 62c0 16 13 28 30 28s30-12 30-28C80 45 50 10 50 10z"/><circle cx="50" cy="62" r="10" fill="none" stroke="currentColor" stroke-width="2" opacity="0.3"/></svg>`,
  },
  {
    id: "ornament-fleur",
    name: "Fleur-de-lis",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5c-3 15-10 25-20 30 5 5 12 3 17 0 0 12-5 22-5 30h16c0-8-5-18-5-30 5 3 12 5 17 0C60 30 53 20 50 5z"/><ellipse cx="50" cy="75" rx="20" ry="6"/><rect x="42" y="78" width="16" height="12" rx="3"/></svg>`,
  },
  {
    id: "ornament-lotus",
    name: "Lotus",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><ellipse cx="50" cy="50" rx="10" ry="25"/><ellipse cx="50" cy="50" rx="10" ry="25" transform="rotate(36 50 50)" opacity="0.8"/><ellipse cx="50" cy="50" rx="10" ry="25" transform="rotate(72 50 50)" opacity="0.6"/><ellipse cx="50" cy="50" rx="10" ry="25" transform="rotate(108 50 50)" opacity="0.6"/><ellipse cx="50" cy="50" rx="10" ry="25" transform="rotate(144 50 50)" opacity="0.8"/><circle cx="50" cy="50" r="6"/></svg>`,
  },
  {
    id: "ornament-hanging-decor",
    name: "Hanging Decor",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="15" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="20" r="6"/><line x1="50" y1="26" x2="50" y2="35" stroke="currentColor" stroke-width="2"/><polygon points="50,35 60,50 50,65 40,50"/><line x1="50" y1="65" x2="50" y2="72" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="76" r="4"/><line x1="50" y1="80" x2="50" y2="85" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="88" r="3"/></svg>`,
  },
  {
    id: "ornament-crescent-star-badge",
    name: "Crescent Badge",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M42 30C32 30 25 38 25 48s7 18 17 18c3.5 0 7-1 10-3-5-3.5-8-9-8-15.5s3-12 8-15.5c-3-2-6.5-3-10-3z"/><polygon points="65,32 67,38 73,38 68,42 70,48 65,44 60,48 62,42 57,38 63,38"/></svg>`,
  },
  {
    id: "ornament-palm-tree",
    name: "Palm Tree",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="46" y="40" width="8" height="55" rx="2"/><path d="M50 40C50 40 30 25 15 30c10-2 22 5 35 10z"/><path d="M50 40C50 40 70 25 85 30c-10-2-22 5-35 10z"/><path d="M50 35C50 35 35 15 25 12c8 0 18 10 25 23z"/><path d="M50 35C50 35 65 15 75 12c-8 0-18 10-25 23z"/><path d="M50 30C50 30 48 8 50 5c2 3 0 25 0 25z"/><ellipse cx="50" cy="95" rx="15" ry="3"/></svg>`,
  },
  {
    id: "ornament-arabian-lamp",
    name: "Arabian Lamp",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><ellipse cx="50" cy="45" rx="25" ry="20"/><path d="M35 60c0 0 5 18 15 25 10-7 15-25 15-25z"/><rect x="42" y="25" width="16" height="6" rx="3"/><rect x="46" y="18" width="8" height="8" rx="2"/><ellipse cx="50" cy="50" rx="8" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "ornament-dome-silhouette",
    name: "Dome Silhouette",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 15c-28 0-45 18-45 38v22h90V53c0-20-17-38-45-38z"/><rect x="47" y="5" width="6" height="14"/><circle cx="50" cy="5" r="4"/></svg>`,
  },
  {
    id: "ornament-ketupat",
    name: "Ketupat",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M50 10L20 40 50 85 80 40z"/><path d="M50 10L30 50 50 85"/><path d="M50 10L70 50 50 85"/><path d="M25 42h50"/><path d="M32 55h36"/><line x1="50" y1="5" x2="50" y2="10" stroke="currentColor" stroke-width="2"/></svg>`,
  },

  // ============================================================
  // --- MORE CRESCENTS ---
  // ============================================================
  {
    id: "crescent-sliver",
    name: "Crescent Sliver",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M55 3c-25 0-45 20-45 47s20 47 45 47c-6-14-9-30-9-47s3-33 9-47z"/></svg>`,
  },
  {
    id: "crescent-with-rays",
    name: "Crescent with Rays",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M40 15C24 15 12 27 12 44s12 29 28 29c5 0 10-1.3 14-3.6C47 65 43 57 43 48c0-12 7-22 16-26-4-3-9-4.5-14-4.5z" opacity="0.9"/><line x1="72" y1="20" x2="80" y2="12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="35" x2="88" y2="32" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="50" x2="90" y2="50" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="65" x2="88" y2="68" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="72" y1="78" x2="80" y2="86" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="82" cy="10" r="2"/><circle cx="90" cy="30" r="1.5"/><circle cx="92" cy="50" r="1.5"/><circle cx="90" cy="70" r="1.5"/><circle cx="82" cy="88" r="2"/></svg>`,
  },
  {
    id: "crescent-nested",
    name: "Nested Crescents",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5C28 5 10 23 10 50s18 45 40 45c-10-12-16-28-16-45s6-33 16-45z" opacity="0.4"/><path d="M55 15C38 15 24 30 24 50s14 35 31 35c-7-10-11-22-11-35s4-25 11-35z" opacity="0.65"/><path d="M60 25C48 25 38 36 38 50s10 25 22 25c-5-7-8-16-8-25s3-18 8-25z" opacity="0.9"/></svg>`,
  },
  {
    id: "crescent-facing-right",
    name: "Right Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M45 5c24.9 0 45 20.1 45 45s-20.1 45-45 45c15-10 25-27 25-45S60 15 45 5z"/></svg>`,
  },
  {
    id: "crescent-calligraphic",
    name: "Calligraphic Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M55 5C30 5 10 25 10 50s20 45 45 45c-12-12-18-28-18-45S43 17 55 5z"/><path d="M55 5c2 3 3 6 3 10-20 4-35 20-35 40 0 15 8 28 20 35-3 0-6-.3-8-.7C15 84 2 68 2 50 2 24 26 3 55 5z" opacity="0.5"/></svg>`,
  },
  {
    id: "crescent-pair-mirrored",
    name: "Mirrored Crescents",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M35 10C18 10 5 28 5 50s13 40 30 40c-8-10-13-24-13-40s5-30 13-40z"/><path d="M65 10c17 0 30 18 30 40s-13 40-30 40c8-10 13-24 13-40s-5-30-13-40z"/></svg>`,
  },
  {
    id: "crescent-quarter",
    name: "Quarter Moon",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5C25 5 5 25 5 50s20 45 45 45V5z"/></svg>`,
  },
  {
    id: "crescent-outline",
    name: "Outline Crescent",
    category: "crescents",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M55 8C32 8 14 26 14 50s18 42 41 42c8 0 16-2.5 22-6.5C69 80 64 70 64 58c0-15 8-28 20-34C78 14 67 8 55 8z"/></svg>`,
  },

  // ============================================================
  // --- MORE MOSQUES ---
  // ============================================================
  {
    id: "mosque-multi-dome",
    name: "Multi Dome Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="5" y="62" width="90" height="14"/><path d="M50 18c-14 0-24 12-24 24h48c0-12-10-24-24-24z"/><rect x="48" y="10" width="4" height="10"/><circle cx="50" cy="9" r="3"/><path d="M18 35c-6 0-10 7-10 14h20c0-7-4-14-10-14z"/><path d="M82 35c-6 0-10 7-10 14h20c0-7-4-14-10-14z"/><path d="M35 42c-5 0-8 5-8 10h16c0-5-3-10-8-10z"/><path d="M65 42c-5 0-8 5-8 10h16c0-5-3-10-8-10z"/><rect x="46" y="50" width="8" height="12" rx="4"/></svg>`,
  },
  {
    id: "mosque-ottoman",
    name: "Ottoman Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 22c-18 0-32 14-32 30v22h64V52c0-16-14-30-32-30z"/><path d="M50 30c-12 0-22 9-22 20h44c0-11-10-20-22-20z" opacity="0.6"/><rect x="47" y="10" width="6" height="14"/><circle cx="50" cy="9" r="4"/><rect x="5" y="18" width="7" height="56"/><path d="M8.5 8L3 18h11z"/><circle cx="8.5" cy="7" r="3"/><rect x="88" y="18" width="7" height="56"/><path d="M91.5 8L86 18h11z"/><circle cx="91.5" cy="7" r="3"/><rect x="44" y="58" width="12" height="16" rx="6"/><rect x="0" y="74" width="100" height="6"/></svg>`,
  },
  {
    id: "mosque-mughal",
    name: "Mughal Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="10" y="55" width="80" height="20"/><path d="M50 20c-10 0-18 10-18 20h36c0-10-8-20-18-20z"/><path d="M50 28c-6 0-10 6-10 12h20c0-6-4-12-10-12z" opacity="0.5"/><rect x="48" y="12" width="4" height="10"/><path d="M50 5l-3 7h6z"/><rect x="12" y="32" width="6" height="23"/><path d="M15 22l-5 10h10z"/><circle cx="15" cy="21" r="2.5"/><rect x="82" y="32" width="6" height="23"/><path d="M85 22l-5 10h10z"/><circle cx="85" cy="21" r="2.5"/><rect x="24" y="38" width="5" height="17"/><rect x="71" y="38" width="5" height="17"/><rect x="44" y="60" width="12" height="15" rx="6"/><rect x="5" y="75" width="90" height="5"/></svg>`,
  },
  {
    id: "mosque-outline",
    name: "Outline Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M50 20c-16 0-28 12-28 26v28h56V46c0-14-12-26-28-26z"/><line x1="50" y1="8" x2="50" y2="20"/><circle cx="50" cy="7" r="3"/><rect x="44" y="55" width="12" height="19" rx="6"/><rect x="8" y="25" width="6" height="49"/><path d="M11 15L6 25h10z"/><rect x="86" y="25" width="6" height="49"/><path d="M89 15L84 25h10z"/><line x1="5" y1="74" x2="95" y2="74"/></svg>`,
  },
  {
    id: "mosque-minimal",
    name: "Minimal Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 25c-20 0-35 15-35 32h70c0-17-15-32-35-32z"/><rect x="15" y="57" width="70" height="18"/><rect x="47" y="15" width="6" height="12"/><circle cx="50" cy="14" r="4"/><rect x="44" y="60" width="12" height="15" rx="6"/></svg>`,
  },
  {
    id: "mosque-desert",
    name: "Desert Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M0 80 Q25 65 50 72 Q75 65 100 80 V95 H0z" opacity="0.3"/><rect x="25" y="42" width="50" height="33"/><path d="M50 22c-12 0-20 9-20 20h40c0-11-8-20-20-20z"/><rect x="48" y="14" width="4" height="10"/><circle cx="50" cy="13" r="3"/><rect x="44" y="55" width="12" height="20" rx="6"/><rect x="78" y="30" width="6" height="45"/><path d="M81 20l-5 10h10z"/><circle cx="81" cy="19" r="2.5"/><rect x="20" y="75" width="60" height="5"/></svg>`,
  },
  {
    id: "mosque-domed-gate",
    name: "Domed Gate",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="10" y="45" width="80" height="30"/><path d="M50 15c-18 0-30 12-30 30h60c0-18-12-30-30-30z"/><path d="M50 55c-8 0-14 6-14 14v6h28v-6c0-8-6-14-14-14z" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="47" y="5" width="6" height="12"/><circle cx="50" cy="5" r="4"/><rect x="5" y="75" width="90" height="5"/></svg>`,
  },
  {
    id: "mosque-small-simple",
    name: "Simple Small Mosque",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="20" y="50" width="60" height="25"/><path d="M50 28c-15 0-25 10-25 22h50c0-12-10-22-25-22z"/><rect x="48" y="18" width="4" height="12"/><circle cx="50" cy="17" r="3"/><rect x="44" y="58" width="12" height="17" rx="6"/><rect x="15" y="75" width="70" height="5"/></svg>`,
  },

  // ============================================================
  // --- MORE LANTERNS ---
  // ============================================================
  {
    id: "lantern-hexagonal",
    name: "Hexagonal Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><rect x="40" y="12" width="20" height="5" rx="2"/><polygon points="50,18 68,30 68,62 50,74 32,62 32,30"/><rect x="40" y="74" width="20" height="5" rx="2"/><path d="M46 80l4 10 4-10z"/><polygon points="50,28 60,35 60,55 50,62 40,55 40,35" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-triple-tier",
    name: "Triple Tier Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="8" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="10" r="3"/><rect x="42" y="14" width="16" height="20" rx="3"/><rect x="38" y="34" width="24" height="4" rx="2"/><rect x="36" y="38" width="28" height="24" rx="4"/><rect x="34" y="62" width="32" height="4" rx="2"/><path d="M38 66c0 0-2 10 12 18 14-8 12-18 12-18z"/></svg>`,
  },
  {
    id: "lantern-crescent-top",
    name: "Crescent Top Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M53 4c-3 0-5 2-5 5 2 0 4-1 5-3 .5 1 1.5 2 3 2C56 6 55 4 53 4z"/><line x1="50" y1="10" x2="50" y2="18" stroke="currentColor" stroke-width="2"/><rect x="38" y="18" width="24" height="5" rx="2"/><rect x="40" y="23" width="20" height="48" rx="4"/><rect x="38" y="71" width="24" height="5" rx="2"/><path d="M45 77l5 12 5-12z"/><path d="M44 34h12M44 46h12M44 58h12" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.25"/></svg>`,
  },
  {
    id: "lantern-persian",
    name: "Persian Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><rect x="44" y="10" width="12" height="5" rx="2"/><path d="M44 15c-8 5-12 15-12 25s4 18 12 22h12c8-4 12-12 12-22s-4-20-12-25z"/><rect x="44" y="62" width="12" height="5" rx="2"/><path d="M47 68l3 8 3-8z"/><ellipse cx="50" cy="38" rx="6" ry="8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-arabian",
    name: "Arabian Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><path d="M42 10h16l4 6H38z"/><path d="M36 16h28v4H36z"/><path d="M36 20c-2 10-3 22 0 35 2 8 6 12 14 15 8-3 12-7 14-15 3-13 2-25 0-35z"/><path d="M38 70h24l-4 8H42z"/><rect x="46" y="78" width="8" height="4" rx="2"/><path d="M48 83l2 6 2-6z"/></svg>`,
  },
  {
    id: "lantern-square",
    name: "Square Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="12" stroke="currentColor" stroke-width="2"/><rect x="35" y="12" width="30" height="6" rx="2"/><rect x="37" y="18" width="26" height="48"/><rect x="35" y="66" width="30" height="6" rx="2"/><path d="M45 73l5 12 5-12z"/><rect x="42" y="28" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><rect x="42" y="48" width="16" height="12" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-bulb",
    name: "Bulb Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="10" stroke="currentColor" stroke-width="2"/><rect x="42" y="10" width="16" height="5" rx="2"/><ellipse cx="50" cy="42" rx="20" ry="26"/><rect x="42" y="66" width="16" height="5" rx="2"/><rect x="44" y="71" width="12" height="4" rx="2"/><path d="M47 76l3 8 3-8z"/></svg>`,
  },
  {
    id: "lantern-outline-simple",
    name: "Outline Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="50" y1="0" x2="50" y2="12"/><rect x="38" y="12" width="24" height="6" rx="2"/><rect x="40" y="18" width="20" height="48" rx="4"/><rect x="38" y="66" width="24" height="6" rx="2"/><line x1="44" y1="30" x2="56" y2="30"/><line x1="44" y1="42" x2="56" y2="42"/><line x1="44" y1="54" x2="56" y2="54"/></svg>`,
  },

  // ============================================================
  // --- MORE PATTERNS ---
  // ============================================================
  {
    id: "pattern-cross-star",
    name: "Cross Star",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M40 5h20v35h35v20H60v35H40V60H5V40h35z"/></svg>`,
  },
  {
    id: "pattern-pinwheel",
    name: "Pinwheel",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 50L50 5 C65 5 78 15 85 30z" opacity="0.9"/><path d="M50 50L95 50 C95 65 85 78 70 85z" opacity="0.75"/><path d="M50 50L50 95 C35 95 22 85 15 70z" opacity="0.6"/><path d="M50 50L5 50 C5 35 15 22 30 15z" opacity="0.45"/><circle cx="50" cy="50" r="6"/></svg>`,
  },
  {
    id: "pattern-nested-squares",
    name: "Nested Squares",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="5" width="90" height="90"/><rect x="15" y="15" width="70" height="70" transform="rotate(15 50 50)"/><rect x="22" y="22" width="56" height="56" transform="rotate(30 50 50)"/><rect x="30" y="30" width="40" height="40" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="5" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-4fold",
    name: "4-Fold Symmetry",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M50 5L95 50L50 95L5 50z"/><circle cx="50" cy="50" r="20"/><path d="M50 5v25M95 50H70M50 95V70M5 50h25"/><circle cx="50" cy="50" r="5" fill="currentColor"/><circle cx="50" cy="5" r="3" fill="currentColor"/><circle cx="95" cy="50" r="3" fill="currentColor"/><circle cx="50" cy="95" r="3" fill="currentColor"/><circle cx="5" cy="50" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-layered-circles",
    name: "Layered Circles",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="35" r="25"/><circle cx="35" cy="60" r="25"/><circle cx="65" cy="60" r="25"/><circle cx="50" cy="50" r="8" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-triangle-tessellation",
    name: "Triangle Tessellation",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="50,5 95,85 5,85"/><polygon points="50,85 5,5 95,5" opacity="0.4"/><polygon points="50,25 78,70 22,70"/><circle cx="50" cy="50" r="5" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-spiral",
    name: "Spiral Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M50 50 C50 35 65 25 75 35 C85 45 78 62 65 62 C52 62 42 52 42 42 C42 28 55 18 68 22 C82 26 90 42 85 58 C80 74 62 82 48 78 C32 74 22 56 28 40"/><circle cx="50" cy="50" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "pattern-trellis",
    name: "Trellis",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 0L50 50L100 0"/><path d="M0 50L50 100L100 50"/><path d="M0 50L50 0L100 50"/><path d="M0 100L50 50L100 100"/><circle cx="50" cy="0" r="3" fill="currentColor"/><circle cx="50" cy="50" r="4" fill="currentColor"/><circle cx="50" cy="100" r="3" fill="currentColor"/><circle cx="0" cy="50" r="3" fill="currentColor"/><circle cx="100" cy="50" r="3" fill="currentColor"/></svg>`,
  },

  // ============================================================
  // --- MORE FRAMES ---
  // ============================================================
  {
    id: "frame-oval",
    name: "Oval Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><ellipse cx="50" cy="50" rx="38" ry="44"/><ellipse cx="50" cy="50" rx="32" ry="38"/><circle cx="50" cy="6" r="3" fill="currentColor"/><circle cx="50" cy="94" r="3" fill="currentColor"/><circle cx="12" cy="50" r="3" fill="currentColor"/><circle cx="88" cy="50" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: "frame-cloud",
    name: "Cloud Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 70 C8 70 5 60 10 52 C5 45 10 35 20 35 C20 22 32 18 42 22 C46 12 58 10 65 18 C72 12 85 15 85 28 C92 30 96 40 90 48 C96 55 92 68 82 68 C82 78 72 82 62 78 C58 85 46 88 40 80 C32 86 20 82 20 70z"/></svg>`,
  },
  {
    id: "frame-rounded-rect",
    name: "Rounded Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="8" y="8" width="84" height="84" rx="20"/><rect x="16" y="16" width="68" height="68" rx="14"/></svg>`,
  },
  {
    id: "frame-trefoil",
    name: "Trefoil Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M50 8C58 8 65 15 65 25C75 18 88 22 88 35C88 45 80 50 72 50C80 50 88 55 88 65C88 78 75 82 65 75C65 85 58 92 50 92C42 92 35 85 35 75C25 82 12 78 12 65C12 55 20 50 28 50C20 50 12 45 12 35C12 22 25 18 35 25C35 15 42 8 50 8z"/></svg>`,
  },
  {
    id: "frame-octagonal",
    name: "Octagonal Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30"/><polygon points="34,12 66,12 88,34 88,66 66,88 34,88 12,66 12,34"/></svg>`,
  },
  {
    id: "frame-shield",
    name: "Shield Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M50 5L10 20V55C10 75 28 90 50 95C72 90 90 75 90 55V20z"/><path d="M50 14L18 27V55C18 72 33 84 50 88C67 84 82 72 82 55V27z"/></svg>`,
  },

  // ============================================================
  // --- MORE STARS ---
  // ============================================================
  {
    id: "star-10pt",
    name: "10-Point Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,2 55,32 80,10 62,38 98,30 68,48 98,70 62,62 80,90 55,68 50,98 45,68 20,90 38,62 2,70 32,48 2,30 38,38 20,10 45,32"/></svg>`,
  },
  {
    id: "star-hollow",
    name: "Hollow Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><polygon points="50,8 63,38 96,38 70,58 80,92 50,72 20,92 30,58 4,38 37,38"/></svg>`,
  },
  {
    id: "star-double",
    name: "Double Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,5 58,38 92,25 68,50 92,75 58,62 50,95 42,62 8,75 32,50 8,25 42,38" opacity="0.6"/><polygon points="50,20 56,42 78,35 62,50 78,65 56,58 50,80 44,58 22,65 38,50 22,35 44,42"/></svg>`,
  },
  {
    id: "star-compass",
    name: "Compass Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,2 55,42 95,50 55,58 50,98 45,58 5,50 45,42"/><polygon points="50,15 54,44 85,50 54,56 50,85 46,56 15,50 46,44" opacity="0.5"/><circle cx="50" cy="50" r="5"/></svg>`,
  },
  {
    id: "star-multi-sparkle",
    name: "Multi Sparkle",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M25 10C26 20 27 21 36 22 27 23 26 24 25 34 24 24 23 23 14 22 23 21 24 20 25 10z"/><path d="M70 5C71 12 72 13 78 14 72 15 71 16 70 22 69 16 68 15 62 14 68 13 69 12 70 5z" opacity="0.8"/><path d="M50 35C51 52 54 55 72 57 54 59 51 62 50 78 49 62 46 59 28 57 46 55 49 52 50 35z"/><path d="M82 50C83 58 84 59 90 60 84 61 83 62 82 70 81 62 80 61 74 60 80 59 81 58 82 50z" opacity="0.6"/><path d="M18 60C19 66 20 67 25 68 20 69 19 70 18 76 17 70 16 69 11 68 16 67 17 66 18 60z" opacity="0.7"/></svg>`,
  },
  {
    id: "star-8pt-outlined",
    name: "Outlined 8-Point",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="50,5 61,35 95,35 68,55 79,85 50,68 21,85 32,55 5,35 39,35"/><polygon points="50,22 57,40 78,40 62,52 67,72 50,60 33,72 38,52 22,40 43,40"/></svg>`,
  },
  {
    id: "star-northern",
    name: "Northern Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,2 54,44 95,50 54,56 50,98 46,56 5,50 46,44"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="3"/></svg>`,
  },

  // ============================================================
  // --- MORE CALLIGRAPHY ---
  // ============================================================
  {
    id: "alhamdulillah-text",
    name: "Alhamdulillah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="14" font-style="italic">Alhamdulillah</text></svg>`,
  },
  {
    id: "jazakallah-text",
    name: "JazakAllah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="16" font-style="italic">JazakAllah</text></svg>`,
  },
  {
    id: "inshallah-text",
    name: "InshAllah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="18" font-style="italic">InshAllah</text></svg>`,
  },
  {
    id: "ramadan-kareem-text",
    name: "Ramadan Kareem",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="42" text-anchor="middle" font-family="serif" font-size="16" font-weight="bold">Ramadan</text><text x="50" y="65" text-anchor="middle" font-family="serif" font-size="14">Kareem</text></svg>`,
  },
  {
    id: "peace-text",
    name: "Peace Be Upon You",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="38" text-anchor="middle" font-family="serif" font-size="12" font-style="italic">Peace</text><text x="50" y="55" text-anchor="middle" font-family="serif" font-size="10">Be Upon</text><text x="50" y="72" text-anchor="middle" font-family="serif" font-size="12" font-style="italic">You</text></svg>`,
  },
  {
    id: "allahu-akbar-text",
    name: "Allahu Akbar",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="42" text-anchor="middle" font-family="serif" font-size="18" font-weight="bold">Allahu</text><text x="50" y="68" text-anchor="middle" font-family="serif" font-size="18" font-weight="bold">Akbar</text></svg>`,
  },
  {
    id: "barakallah-text",
    name: "BarakAllah",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><text x="50" y="58" text-anchor="middle" font-family="serif" font-size="16" font-style="italic">BarakAllah</text></svg>`,
  },
  {
    id: "quran-stand",
    name: "Quran Stand",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 15 C50 15 30 12 18 14 L18 60 C30 58 50 62 50 62 C50 62 70 58 82 60 L82 14 C70 12 50 15 50 15z" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="15" x2="50" y2="62" stroke="currentColor" stroke-width="1.5"/><path d="M30 70L50 62L70 70"/><path d="M35 70L50 85L65 70" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
  },

  // ============================================================
  // --- MORE BORDERS ---
  // ============================================================
  {
    id: "border-star-chain",
    name: "Star Chain",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="15,50 17,44 23,44 18,40 20,34 15,38 10,34 12,40 7,44 13,44"/><polygon points="38,50 40,44 46,44 41,40 43,34 38,38 33,34 35,40 30,44 36,44"/><polygon points="62,50 64,44 70,44 65,40 67,34 62,38 57,34 59,40 54,44 60,44"/><polygon points="85,50 87,44 93,44 88,40 90,34 85,38 80,34 82,40 77,44 83,44"/><line x1="5" y1="55" x2="95" y2="55" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: "border-crescent-chain",
    name: "Crescent Chain",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M15 42c-5 0-8 4-8 8 3-2 6-2 8 0 2-2 5-2 8 0 0-4-3-8-8-8z"/><path d="M38 42c-5 0-8 4-8 8 3-2 6-2 8 0 2-2 5-2 8 0 0-4-3-8-8-8z"/><path d="M62 42c-5 0-8 4-8 8 3-2 6-2 8 0 2-2 5-2 8 0 0-4-3-8-8-8z"/><path d="M85 42c-5 0-8 4-8 8 3-2 6-2 8 0 2-2 5-2 8 0 0-4-3-8-8-8z"/><line x1="5" y1="58" x2="95" y2="58" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: "border-lantern-chain",
    name: "Lantern Chain",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="0" y1="35" x2="100" y2="35" stroke="currentColor" stroke-width="1.5"/><rect x="8" y="38" width="10" height="22" rx="2"/><rect x="6" y="60" width="14" height="3" rx="1"/><rect x="30" y="38" width="10" height="22" rx="2"/><rect x="28" y="60" width="14" height="3" rx="1"/><rect x="52" y="38" width="10" height="22" rx="2"/><rect x="50" y="60" width="14" height="3" rx="1"/><rect x="74" y="38" width="10" height="22" rx="2"/><rect x="72" y="60" width="14" height="3" rx="1"/></svg>`,
  },
  {
    id: "border-heart-vine",
    name: "Heart Vine",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 55 C10 55 15 50 25 55 C35 50 40 55 50 55 C60 55 65 50 75 55 C85 50 90 55 100 55"/><path d="M12 55C12 48 18 44 22 48C26 44 32 48 32 55" fill="currentColor" stroke="none" opacity="0.7"/><path d="M42 55C42 48 48 44 52 48C56 44 62 48 62 55" fill="currentColor" stroke="none" opacity="0.7"/><path d="M72 55C72 48 78 44 82 48C86 44 92 48 92 55" fill="currentColor" stroke="none" opacity="0.7"/></svg>`,
  },
  {
    id: "border-circle-chain",
    name: "Circle Chain",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="50" r="8"/><circle cx="32" cy="50" r="8"/><circle cx="52" cy="50" r="8"/><circle cx="72" cy="50" r="8"/><circle cx="92" cy="50" r="8"/><circle cx="12" cy="50" r="3" fill="currentColor" stroke="none"/><circle cx="32" cy="50" r="3" fill="currentColor" stroke="none"/><circle cx="52" cy="50" r="3" fill="currentColor" stroke="none"/><circle cx="72" cy="50" r="3" fill="currentColor" stroke="none"/><circle cx="92" cy="50" r="3" fill="currentColor" stroke="none"/></svg>`,
  },

  // ============================================================
  // --- MORE ORNAMENTS ---
  // ============================================================
  {
    id: "ornament-minaret-finial",
    name: "Minaret Finial",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="10" r="6"/><rect x="47" y="16" width="6" height="10"/><path d="M40 26h20l-4 12H44z"/><rect x="44" y="38" width="12" height="30"/><rect x="40" y="68" width="20" height="4" rx="2"/><rect x="42" y="72" width="16" height="4" rx="2"/><rect x="38" y="76" width="24" height="6" rx="2"/><path d="M50 3l-2 4h4z"/></svg>`,
  },
  {
    id: "ornament-tughra",
    name: "Tughra Ornament",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 70 C20 40 35 20 55 20 C70 20 80 32 75 45 C70 58 55 60 50 55 C45 50 48 42 55 42"/><path d="M55 20 C55 20 60 10 65 12 C70 14 62 22 55 20z" fill="currentColor"/><path d="M75 45 L82 35 L85 40" stroke-linecap="round"/><path d="M20 70 C30 75 50 78 75 70" /><path d="M25 76 C35 80 55 82 78 76" /><line x1="50" y1="55" x2="50" y2="80" stroke-width="1.5"/></svg>`,
  },
  {
    id: "ornament-keyhole",
    name: "Keyhole Ornament",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="35" r="25"/><rect x="40" y="52" width="20" height="40" rx="2"/><circle cx="50" cy="35" r="12" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
  },
  {
    id: "ornament-vase",
    name: "Decorative Vase",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="40" y="8" width="20" height="8" rx="3"/><path d="M42 16c-8 10-15 25-15 40 0 12 5 20 12 25h22c7-5 12-13 12-25 0-15-7-30-15-40z"/><rect x="35" y="82" width="30" height="6" rx="3"/><ellipse cx="50" cy="45" rx="8" ry="12" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "ornament-peacock-feather",
    name: "Peacock Feather",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5C42 25 32 40 32 55c0 12 8 20 18 20s18-8 18-20c0-15-10-30-18-50z" opacity="0.7"/><ellipse cx="50" cy="55" rx="10" ry="14" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="52" r="5"/><line x1="50" y1="75" x2="50" y2="95" stroke="currentColor" stroke-width="2.5"/></svg>`,
  },
  {
    id: "ornament-sun",
    name: "Sun Ornament",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="18"/><path d="M50 5v15M50 80v15M5 50h15M80 50h15M17 17l11 11M72 72l11 11M83 17l-11 11M28 72l-11 11" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M30 12l4 13M70 12l-4 13M88 30l-13 4M88 70l-13-4M70 88l-4-13M30 88l4-13M12 70l13-4M12 30l13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/></svg>`,
  },
  {
    id: "ornament-cloud",
    name: "Islamic Cloud",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M25 65C12 65 5 56 10 48 5 42 8 34 18 32 18 22 28 18 38 22 42 14 52 12 60 18 66 12 78 14 80 25 88 25 94 34 90 42 96 48 92 60 82 60 82 70 74 74 65 72 60 78 50 80 44 74 36 80 25 76 25 65z" opacity="0.85"/></svg>`,
  },
  {
    id: "ornament-banner",
    name: "Banner",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M10 25h80v40H10z" opacity="0.85"/><path d="M10 25L0 35v20l10-10z"/><path d="M90 25l10 10v20l-10-10z"/><path d="M40 65v20l10-8 10 8V65z"/></svg>`,
  },
  {
    id: "ornament-yin-yang-islamic",
    name: "Islamic Yin Yang",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5A45 45 0 0 1 50 95A22.5 22.5 0 0 1 50 50A22.5 22.5 0 0 0 50 5z"/><circle cx="50" cy="27.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="72.5" r="6"/><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`,
  },
  {
    id: "ornament-tassle",
    name: "Tassle",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><line x1="50" y1="0" x2="50" y2="18" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="22" r="6"/><rect x="42" y="28" width="16" height="10" rx="3"/><line x1="43" y1="38" x2="40" y2="90" stroke="currentColor" stroke-width="2"/><line x1="46" y1="38" x2="44" y2="92" stroke="currentColor" stroke-width="2"/><line x1="50" y1="38" x2="50" y2="95" stroke="currentColor" stroke-width="2"/><line x1="54" y1="38" x2="56" y2="92" stroke="currentColor" stroke-width="2"/><line x1="57" y1="38" x2="60" y2="90" stroke="currentColor" stroke-width="2"/></svg>`,
  },

  // ============================================================
  // --- ILLUSTRATIONS (detailed Islamic illustrations) ---
  // ============================================================

  // ── Mosque Illustrations ──────────────────────────────────────
  {
    id: "illust-grand-mosque",
    name: "Grand Mosque",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" fill="currentColor"><path d="M100 10c-20 0-35 18-35 35h70c0-17-15-35-35-35z"/><circle cx="100" cy="8" r="3"/><rect x="68" y="45" width="64" height="5"/><rect x="72" y="50" width="56" height="60"/><rect x="60" y="110" width="80" height="8" rx="2"/><rect x="50" y="118" width="100" height="4"/><rect x="45" y="122" width="110" height="38" rx="2"/><rect x="88" y="130" width="24" height="30" rx="12 12 0 0"/><rect x="55" y="135" width="14" height="18" rx="7 7 0 0" opacity="0.6"/><rect x="131" y="135" width="14" height="18" rx="7 7 0 0" opacity="0.6"/><rect x="22" y="40" width="8" height="120"/><rect x="170" y="40" width="8" height="120"/><path d="M26 40c-6 0-10-8-10-15s4-15 10-15 10 8 10 15-4 15-10 15z"/><path d="M174 40c-6 0-10-8-10-15s4-15 10-15 10 8 10 15-4 15-10 15z"/><circle cx="26" cy="8" r="2.5"/><circle cx="174" cy="8" r="2.5"/><line x1="26" y1="5" x2="26" y2="0" stroke="currentColor" stroke-width="1.5"/><line x1="174" y1="5" x2="174" y2="0" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: "illust-mosque-skyline",
    name: "Mosque Skyline",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100" fill="currentColor"><rect x="0" y="70" width="240" height="30"/><path d="M30 70V40h8v30z"/><path d="M34 40c-5 0-8-6-8-12s3-12 8-12 8 6 8 12-3 12-8 12z"/><circle cx="34" cy="14" r="2"/><path d="M70 70V30c0-15 15-25 30-25s30 10 30 25v40z"/><rect x="90" y="50" width="20" height="20" rx="10 10 0 0" opacity="0.15"/><path d="M145 70V45h6v25z"/><path d="M148 45c-4 0-7-5-7-10s3-10 7-10 7 5 7 10-3 10-7 10z"/><circle cx="148" cy="23" r="1.5"/><path d="M170 70V35c0-12 12-20 25-20s25 8 25 20v35z"/><rect x="187" y="52" width="16" height="18" rx="8 8 0 0" opacity="0.15"/><circle cx="100" cy="8" r="2.5"/><line x1="100" y1="5" x2="100" y2="0" stroke="currentColor" stroke-width="1.5"/><circle cx="195" cy="17" r="2"/><line x1="195" y1="15" x2="195" y2="10" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: "illust-mosque-dome",
    name: "Mosque Dome Detail",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="currentColor"><path d="M60 15c-30 0-50 25-50 50h100c0-25-20-50-50-50z"/><rect x="12" y="65" width="96" height="8" rx="2"/><rect x="8" y="73" width="104" height="6"/><rect x="52" y="79" width="16" height="30"/><rect x="20" y="79" width="12" height="20" rx="6 6 0 0" opacity="0.6"/><rect x="88" y="79" width="12" height="20" rx="6 6 0 0" opacity="0.6"/><rect x="20" y="99" width="80" height="6"/><rect x="15" y="105" width="90" height="15" rx="2"/><circle cx="60" cy="12" r="4"/><line x1="60" y1="8" x2="60" y2="0" stroke="currentColor" stroke-width="2"/><path d="M60 30a15 15 0 0 1 15 15H45a15 15 0 0 1 15-15z" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-masjid-nabawi",
    name: "Masjid Nabawi Style",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 130" fill="currentColor"><rect x="40" y="90" width="160" height="40" rx="2"/><path d="M120 30c-25 0-45 20-45 40h90c0-20-20-40-45-40z"/><rect x="78" y="70" width="84" height="8" rx="2"/><rect x="75" y="78" width="90" height="12"/><circle cx="120" cy="28" r="3.5"/><line x1="120" y1="24" x2="120" y2="15" stroke="currentColor" stroke-width="2"/><rect x="108" y="100" width="24" height="30" rx="12 12 0 0"/><rect x="55" y="100" width="14" height="22" rx="7 7 0 0" opacity="0.5"/><rect x="171" y="100" width="14" height="22" rx="7 7 0 0" opacity="0.5"/><rect x="28" y="30" width="7" height="100"/><rect x="205" y="30" width="7" height="100"/><path d="M31.5 30c-5 0-9-7-9-14s4-14 9-14 9 7 9 14-4 14-9 14z"/><path d="M208.5 30c-5 0-9-7-9-14s4-14 9-14 9 7 9 14-4 14-9 14z"/><circle cx="31.5" cy="0" r="2"/><circle cx="208.5" cy="0" r="2"/><rect x="10" y="25" width="6" height="105"/><rect x="224" y="25" width="6" height="105"/><path d="M13 25c-4 0-7-6-7-12s3-12 7-12 7 6 7 12-3 12-7 12z"/><path d="M227 25c-4 0-7-6-7-12s3-12 7-12 7 6 7 12-3 12-7 12z"/><circle cx="13" cy="0" r="1.5"/><circle cx="227" cy="0" r="1.5"/></svg>`,
  },

  // ── Lantern Illustrations ─────────────────────────────────────
  {
    id: "illust-hanging-lanterns",
    name: "Hanging Lanterns Row",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120" fill="currentColor"><g><line x1="40" y1="0" x2="40" y2="20" stroke="currentColor" stroke-width="1.5"/><rect x="32" y="18" width="16" height="4" rx="2"/><rect x="30" y="22" width="20" height="35" rx="3"/><path d="M30 40h20" stroke="currentColor" stroke-width="0.5" fill="none"/><path d="M30 48h20" stroke="currentColor" stroke-width="0.5" fill="none"/><rect x="34" y="57" width="12" height="4" rx="2"/><path d="M40 61v8" stroke="currentColor" stroke-width="1.5"/><circle cx="40" cy="71" r="2"/></g><g><line x1="100" y1="0" x2="100" y2="12" stroke="currentColor" stroke-width="1.5"/><rect x="90" y="10" width="20" height="5" rx="2.5"/><rect x="87" y="15" width="26" height="45" rx="4"/><path d="M87 28h26" stroke="currentColor" stroke-width="0.5" fill="none"/><path d="M87 38h26" stroke="currentColor" stroke-width="0.5" fill="none"/><path d="M87 48h26" stroke="currentColor" stroke-width="0.5" fill="none"/><rect x="92" y="60" width="16" height="5" rx="2.5"/><path d="M100 65v10" stroke="currentColor" stroke-width="1.5"/><circle cx="100" cy="77" r="2.5"/></g><g><line x1="160" y1="0" x2="160" y2="16" stroke="currentColor" stroke-width="1.5"/><rect x="153" y="14" width="14" height="4" rx="2"/><rect x="151" y="18" width="18" height="30" rx="2.5"/><path d="M151 30h18" stroke="currentColor" stroke-width="0.5" fill="none"/><path d="M151 38h18" stroke="currentColor" stroke-width="0.5" fill="none"/><rect x="155" y="48" width="10" height="3" rx="1.5"/><path d="M160 51v7" stroke="currentColor" stroke-width="1.5"/><circle cx="160" cy="60" r="2"/></g></svg>`,
  },
  {
    id: "illust-ornate-lantern",
    name: "Ornate Lantern",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 150" fill="currentColor"><line x1="40" y1="0" x2="40" y2="15" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="18" r="4"/><rect x="28" y="22" width="24" height="6" rx="3"/><path d="M25 28c0 0-5 15-5 35s5 35 5 35h30c0 0 5-15 5-35s-5-35-5-35z"/><path d="M25 48h30" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.4"/><path d="M23 63h34" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.4"/><path d="M25 78h30" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.4"/><rect x="33" y="55" width="14" height="20" rx="7 7 0 0" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><rect x="28" y="98" width="24" height="6" rx="3"/><path d="M34 104v10l6 8 6-8v-10" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="40" cy="125" r="3"/><path d="M37 128l-3 10M40 128v12M43 128l3 10" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: "illust-lantern-cluster",
    name: "Lantern Cluster",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140" fill="currentColor"><g opacity="0.7"><line x1="30" y1="0" x2="30" y2="25" stroke="currentColor" stroke-width="1.5"/><rect x="22" y="24" width="16" height="40" rx="8"/><rect x="25" y="64" width="10" height="3" rx="1.5"/><circle cx="30" cy="72" r="2"/></g><g><line x1="70" y1="0" x2="70" y2="15" stroke="currentColor" stroke-width="1.5"/><rect x="58" y="13" width="24" height="55" rx="4"/><path d="M58 30h24M58 43h24M58 56h24" stroke="currentColor" stroke-width="0.5" fill="none" opacity="0.3"/><rect x="63" y="68" width="14" height="4" rx="2"/><path d="M70 72v8" stroke="currentColor" stroke-width="1.5"/><circle cx="70" cy="83" r="2.5"/></g><g><line x1="110" y1="0" x2="110" y2="10" stroke="currentColor" stroke-width="1.5"/><rect x="100" y="8" width="20" height="50" rx="10"/><path d="M100 25h20M100 38h20" stroke="currentColor" stroke-width="0.5" fill="none" opacity="0.3"/><rect x="104" y="58" width="12" height="3" rx="1.5"/><circle cx="110" cy="66" r="2"/></g><g opacity="0.7"><line x1="150" y1="0" x2="150" y2="20" stroke="currentColor" stroke-width="1.5"/><rect x="143" y="18" width="14" height="35" rx="7"/><rect x="146" y="53" width="8" height="3" rx="1.5"/><circle cx="150" cy="60" r="2"/></g></svg>`,
  },

  // ── Moon & Stars Illustrations ────────────────────────────────
  {
    id: "illust-crescent-stars-scene",
    name: "Crescent & Stars Scene",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" fill="currentColor"><circle cx="80" cy="50" r="40"/><circle cx="95" cy="38" r="35" fill="white"/><path d="M30 25l2.5 7.7h8.1l-6.6 4.8 2.5 7.7-6.5-4.7-6.5 4.7 2.5-7.7-6.6-4.8h8.1z" opacity="0.8"/><path d="M130 15l2 6h6.3l-5.1 3.7 2 6-5.2-3.8-5.2 3.8 2-6-5.1-3.7h6.3z" opacity="0.6"/><path d="M45 80l1.5 4.6h4.8l-3.9 2.8 1.5 4.6-3.9-2.8-3.9 2.8 1.5-4.6-3.9-2.8h4.8z" opacity="0.5"/><path d="M120 70l1.5 4.6h4.8l-3.9 2.8 1.5 4.6-3.9-2.8-3.9 2.8 1.5-4.6-3.9-2.8h4.8z" opacity="0.7"/><circle cx="20" cy="60" r="1.5" opacity="0.4"/><circle cx="145" cy="50" r="1.5" opacity="0.4"/><circle cx="60" cy="10" r="1.5" opacity="0.3"/><circle cx="110" cy="95" r="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-night-sky",
    name: "Night Sky Scene",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" fill="currentColor"><circle cx="160" cy="30" r="25"/><circle cx="172" cy="22" r="22" fill="white"/><path d="M20 15l2 6h6l-5 3.5 2 6-5-3.5-5 3.5 2-6-5-3.5h6z" opacity="0.7"/><path d="M50 30l1.5 4.5h4.7l-3.8 2.8 1.5 4.5-3.9-2.8-3.9 2.8 1.5-4.5-3.8-2.8h4.7z" opacity="0.5"/><path d="M90 10l1.5 4.5h4.7l-3.8 2.8 1.5 4.5-3.9-2.8-3.9 2.8 1.5-4.5-3.8-2.8h4.7z" opacity="0.6"/><path d="M120 50l1 3h3.2l-2.6 1.9 1 3-2.6-1.9-2.6 1.9 1-3-2.6-1.9h3.2z" opacity="0.4"/><circle cx="30" cy="50" r="1.5" opacity="0.3"/><circle cx="70" cy="60" r="1" opacity="0.3"/><circle cx="100" cy="40" r="1.5" opacity="0.25"/><circle cx="140" cy="65" r="1" opacity="0.3"/><circle cx="180" cy="60" r="1" opacity="0.2"/><circle cx="60" cy="15" r="1" opacity="0.2"/><circle cx="110" cy="25" r="1" opacity="0.2"/></svg>`,
  },

  // ── Kaaba Illustration ────────────────────────────────────────
  {
    id: "illust-kaaba",
    name: "Kaaba",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="currentColor"><path d="M20 40l40-20 40 20v60H20z"/><rect x="20" y="60" width="80" height="12" opacity="0.3"/><line x1="60" y1="20" x2="60" y2="100" stroke="currentColor" stroke-width="0.5" opacity="0.2"/><rect x="50" y="75" width="20" height="25" rx="10 10 0 0" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M20 100h80" stroke="currentColor" stroke-width="2"/><path d="M15 105h90" stroke="currentColor" stroke-width="1" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-kaaba-detail",
    name: "Kaaba Detailed",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" fill="currentColor"><path d="M25 45l45-22 45 22v70H25z"/><rect x="25" y="65" width="90" height="14" opacity="0.25"/><rect x="25" y="65" width="90" height="2" opacity="0.5"/><rect x="25" y="77" width="90" height="2" opacity="0.5"/><rect x="60" y="85" width="20" height="30" rx="10 10 0 0" fill="none" stroke="currentColor" stroke-width="2" opacity="0.4"/><rect x="35" y="50" width="12" height="15" rx="6 6 0 0" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><rect x="93" y="50" width="12" height="15" rx="6 6 0 0" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M25 115h90" stroke="currentColor" stroke-width="2.5"/><circle cx="70" cy="25" r="8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },

  // ── Prayer / Worship Illustrations ────────────────────────────
  {
    id: "illust-prayer-hands",
    name: "Prayer Hands (Dua)",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="currentColor"><path d="M35 90c0-30 5-50 15-65 3-5 5-5 5-5v70z" opacity="0.9"/><path d="M65 90c0-30-5-50-15-65-3-5-5-5-5-5v70z" opacity="0.9"/><path d="M30 90c0-25 4-45 12-60" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M70 90c0-25-4-45-12-60" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="50" cy="95" rx="25" ry="8" opacity="0.15"/><path d="M42 25c0 0-3-4-2-8s5-6 8-4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><path d="M58 25c0 0 3-4 2-8s-5-6-8-4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/></svg>`,
  },
  {
    id: "illust-prayer-mat",
    name: "Prayer Mat",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" fill="currentColor"><rect x="10" y="10" width="100" height="60" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="15" y="15" width="90" height="50" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><path d="M60 15c-15 0-25 10-25 20h50c0-10-10-20-25-20z" opacity="0.2"/><rect x="30" y="45" width="60" height="1" opacity="0.2"/><rect x="35" y="50" width="50" height="1" opacity="0.15"/><circle cx="60" cy="55" r="3" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><rect x="20" y="10" width="1" height="60" opacity="0.1"/><rect x="99" y="10" width="1" height="60" opacity="0.1"/></svg>`,
  },
  {
    id: "illust-quran-stand",
    name: "Quran on Stand",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130" fill="currentColor"><path d="M30 100l30-20 30 20z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="60" y1="80" x2="60" y2="50" stroke="currentColor" stroke-width="2"/><path d="M30 50c0-5 10-10 28-10h4c18 0 28 5 28 10v5H30z" opacity="0.8"/><path d="M30 55h60v30c0 3-10 6-30 6s-30-3-30-6z" opacity="0.6"/><path d="M60 45v42" stroke="currentColor" stroke-width="1" opacity="0.3"/><rect x="35" y="60" width="20" height="1" opacity="0.3"/><rect x="65" y="60" width="20" height="1" opacity="0.3"/><rect x="37" y="65" width="16" height="1" opacity="0.2"/><rect x="67" y="65" width="16" height="1" opacity="0.2"/><rect x="35" y="70" width="20" height="1" opacity="0.3"/><rect x="65" y="70" width="20" height="1" opacity="0.3"/><path d="M20 115h80" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-quran-open",
    name: "Open Quran",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" fill="currentColor"><path d="M80 20C65 20 15 15 10 25v55c5-8 55-5 70-3z" opacity="0.7"/><path d="M80 20c15 0 65-5 70 5v55c-5-8-55-5-70-3z" opacity="0.7"/><path d="M80 20v57" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><rect x="25" y="35" width="35" height="1" opacity="0.2"/><rect x="25" y="42" width="40" height="1" opacity="0.2"/><rect x="25" y="49" width="35" height="1" opacity="0.2"/><rect x="25" y="56" width="42" height="1" opacity="0.2"/><rect x="25" y="63" width="38" height="1" opacity="0.2"/><rect x="100" y="35" width="35" height="1" opacity="0.2"/><rect x="98" y="42" width="40" height="1" opacity="0.2"/><rect x="100" y="49" width="35" height="1" opacity="0.2"/><rect x="98" y="56" width="42" height="1" opacity="0.2"/><rect x="100" y="63" width="38" height="1" opacity="0.2"/><path d="M10 80c10-6 60-4 70-3M150 80c-10-6-60-4-70-3" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-tasbih",
    name: "Tasbih (Prayer Beads)",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="currentColor"><circle cx="50" cy="55" r="35" fill="none" stroke="currentColor" stroke-width="1" opacity="0.15"/><g opacity="0.8"><circle cx="50" cy="20" r="4"/><circle cx="62" cy="22" r="4"/><circle cx="73" cy="28" r="4"/><circle cx="80" cy="38" r="4"/><circle cx="84" cy="50" r="4"/><circle cx="82" cy="62" r="4"/><circle cx="76" cy="72" r="4"/><circle cx="66" cy="80" r="4"/><circle cx="54" cy="84" r="4"/><circle cx="42" cy="82" r="4"/><circle cx="32" cy="76" r="4"/><circle cx="24" cy="66" r="4"/><circle cx="20" cy="54" r="4"/><circle cx="20" cy="42" r="4"/><circle cx="26" cy="32" r="4"/><circle cx="36" cy="24" r="4"/></g><line x1="50" y1="16" x2="50" y2="5" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="3" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="50" cy="108" rx="6" ry="10" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="3" x2="50" y2="-5" stroke="currentColor" stroke-width="1.5" opacity="0.5"/></svg>`,
  },

  // ── Architectural Illustrations ───────────────────────────────
  {
    id: "illust-mihrab",
    name: "Mihrab (Prayer Niche)",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" fill="currentColor"><rect x="10" y="5" width="80" height="130" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 15c0 0 0-0 30-0s30 0 30 0v60c0 20-15 35-30 35s-30-15-30-35z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M30 25c0 0 0-0 20-0s20 0 20 0v45c0 15-10 25-20 25s-20-10-20-25z" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M50 42v-15" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="25" r="3" opacity="0.2"/><line x1="10" y1="120" x2="90" y2="120" stroke="currentColor" stroke-width="1" opacity="0.3"/><line x1="10" y1="125" x2="90" y2="125" stroke="currentColor" stroke-width="1" opacity="0.2"/></svg>`,
  },
  {
    id: "illust-islamic-arch",
    name: "Islamic Arch Window",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" fill="currentColor"><rect x="10" y="10" width="80" height="125" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 20h64v70c0 25-15 40-32 40s-32-15-32-40z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M25 28h50v55c0 20-12 32-25 32s-25-12-25-32z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><path d="M50 28v87" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><path d="M18 60h64" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/><circle cx="50" cy="50" r="5" opacity="0.1"/></svg>`,
  },
  {
    id: "illust-islamic-door",
    name: "Islamic Door",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" fill="currentColor"><rect x="10" y="5" width="80" height="140" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M10 5h80v50c0 25-20 40-40 40s-40-15-40-40z" fill="none" stroke="currentColor" stroke-width="2"/><rect x="18" y="100" width="28" height="45" rx="14 14 0 0" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="54" y="100" width="28" height="45" rx="14 14 0 0" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="44" cy="125" r="2.5"/><circle cx="56" cy="125" r="2.5"/><path d="M50 5v90" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="40" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="40" r="6" opacity="0.1"/></svg>`,
  },
  {
    id: "illust-minaret",
    name: "Minaret Tower",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 180" fill="currentColor"><rect x="20" y="50" width="20" height="120" rx="1"/><rect x="15" y="45" width="30" height="8" rx="2"/><rect x="18" y="80" width="24" height="6" rx="1" opacity="0.3"/><rect x="12" y="78" width="36" height="3" rx="1" opacity="0.5"/><rect x="18" y="120" width="24" height="6" rx="1" opacity="0.3"/><rect x="12" y="118" width="36" height="3" rx="1" opacity="0.5"/><rect x="22" y="145" width="16" height="25" rx="8 8 0 0" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M30 45c-8 0-14-10-14-18s6-18 14-18 14 10 14 18-6 18-14 18z"/><circle cx="30" cy="7" r="4"/><line x1="30" y1="3" x2="30" y2="-5" stroke="currentColor" stroke-width="2"/><circle cx="30" cy="-7" r="2"/></svg>`,
  },

  // ── Nature & Decorative Illustrations ─────────────────────────
  {
    id: "illust-date-palm",
    name: "Date Palm Tree",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" fill="currentColor"><rect x="55" y="60" width="10" height="85" rx="3"/><path d="M60 60c-5-15-25-25-45-20 15 0 30 10 40 25z" opacity="0.8"/><path d="M60 60c5-15 25-25 45-20-15 0-30 10-40 25z" opacity="0.8"/><path d="M60 55c-8-18-35-22-50-15 18-2 38 5 48 20z" opacity="0.6"/><path d="M60 55c8-18 35-22 50-15-18-2-38 5-48 20z" opacity="0.6"/><path d="M60 50c-3-20-20-30-35-28 12 2 25 12 33 30z" opacity="0.7"/><path d="M60 50c3-20 20-30 35-28-12 2-25 12-33 30z" opacity="0.7"/><circle cx="40" cy="55" r="3" opacity="0.5"/><circle cx="80" cy="55" r="3" opacity="0.5"/><circle cx="35" cy="50" r="2.5" opacity="0.4"/><circle cx="85" cy="50" r="2.5" opacity="0.4"/><ellipse cx="60" cy="148" rx="20" ry="3" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-desert-scene",
    name: "Desert Scene with Mosque",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100" fill="currentColor"><path d="M0 80Q30 60 60 75Q90 55 120 70Q150 50 180 65Q210 55 240 70V100H0z" opacity="0.3"/><path d="M0 90Q40 70 80 85Q120 70 160 80Q200 68 240 82V100H0z" opacity="0.5"/><path d="M140 60c-10 0-18 8-18 16h36c0-8-8-16-18-16z" opacity="0.8"/><rect x="136" y="76" width="8" height="14"/><circle cx="140" cy="58" r="2"/><rect x="125" y="76" width="30" height="4" rx="1"/><rect x="160" y="55" width="4" height="35"/><path d="M162 55c-3 0-5-4-5-8s2-8 5-8 5 4 5 8-2 8-5 8z" opacity="0.8"/><circle cx="162" cy="38" r="1.5"/><circle cx="200" cy="30" r="15"/><circle cx="210" cy="24" r="13" fill="white"/></svg>`,
  },
  {
    id: "illust-rosette",
    name: "Islamic Rosette",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/><circle cx="50" cy="50" r="8" opacity="0.15"/><path d="M50 5v90M5 50h90" stroke="currentColor" stroke-width="0.8" opacity="0.15"/><path d="M18 18l64 64M82 18l-64 64" stroke="currentColor" stroke-width="0.8" opacity="0.15"/><circle cx="50" cy="12" r="3" opacity="0.3"/><circle cx="50" cy="88" r="3" opacity="0.3"/><circle cx="12" cy="50" r="3" opacity="0.3"/><circle cx="88" cy="50" r="3" opacity="0.3"/><circle cx="23" cy="23" r="2.5" opacity="0.25"/><circle cx="77" cy="23" r="2.5" opacity="0.25"/><circle cx="23" cy="77" r="2.5" opacity="0.25"/><circle cx="77" cy="77" r="2.5" opacity="0.25"/></svg>`,
  },
  {
    id: "illust-geometric-mandala",
    name: "Geometric Mandala",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="currentColor"><circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="60" cy="60" r="25" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/><circle cx="60" cy="60" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="60" cy="60" r="5" opacity="0.2"/><rect x="35" y="35" width="50" height="50" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2" transform="rotate(45 60 60)"/><rect x="40" y="40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.15" transform="rotate(22.5 60 60)"/><path d="M60 5v110M5 60h110" stroke="currentColor" stroke-width="0.5" opacity="0.1"/><path d="M21 21l78 78M99 21l-78 78" stroke="currentColor" stroke-width="0.5" opacity="0.1"/><circle cx="60" cy="8" r="3" opacity="0.3"/><circle cx="60" cy="112" r="3" opacity="0.3"/><circle cx="8" cy="60" r="3" opacity="0.3"/><circle cx="112" cy="60" r="3" opacity="0.3"/></svg>`,
  },

  // ── Divider & Separator Illustrations ─────────────────────────
  {
    id: "illust-ornate-divider",
    name: "Ornate Divider",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 30" fill="currentColor"><line x1="10" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="1.5"/><line x1="120" y1="15" x2="190" y2="15" stroke="currentColor" stroke-width="1.5"/><rect x="92" y="7" width="16" height="16" rx="0" transform="rotate(45 100 15)" opacity="0.3"/><circle cx="100" cy="15" r="5"/><circle cx="82" cy="15" r="2.5" opacity="0.5"/><circle cx="118" cy="15" r="2.5" opacity="0.5"/><circle cx="68" cy="15" r="1.5" opacity="0.3"/><circle cx="132" cy="15" r="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-floral-divider",
    name: "Floral Divider",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 40" fill="currentColor"><line x1="5" y1="20" x2="75" y2="20" stroke="currentColor" stroke-width="1"/><line x1="145" y1="20" x2="215" y2="20" stroke="currentColor" stroke-width="1"/><circle cx="110" cy="20" r="8"/><circle cx="110" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M98 20c0-6-8-10-16-8 6 1 10 5 12 10z" opacity="0.6"/><path d="M122 20c0-6 8-10 16-8-6 1-10 5-12 10z" opacity="0.6"/><path d="M98 20c0 6-8 10-16 8 6-1 10-5 12-10z" opacity="0.6"/><path d="M122 20c0 6 8 10 16 8-6-1-10-5-12-10z" opacity="0.6"/><circle cx="80" cy="20" r="2" opacity="0.4"/><circle cx="140" cy="20" r="2" opacity="0.4"/></svg>`,
  },
  {
    id: "illust-islamic-border-top",
    name: "Islamic Top Border",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 50" fill="currentColor"><path d="M0 45h200" stroke="currentColor" stroke-width="1.5"/><path d="M0 40h200" stroke="currentColor" stroke-width="0.5" opacity="0.3"/><path d="M25 45c0-15 10-25 25-25s25 10 25 20"/><path d="M75 40c0-15 10-25 25-25s25 10 25 20"/><path d="M125 40c0-15 10-25 25-25s25 10 25 20"/><circle cx="50" cy="15" r="3" opacity="0.4"/><circle cx="100" cy="10" r="3" opacity="0.4"/><circle cx="150" cy="10" r="3" opacity="0.4"/></svg>`,
  },
  {
    id: "illust-star-divider",
    name: "Star Divider",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 24" fill="currentColor"><line x1="5" y1="12" x2="70" y2="12" stroke="currentColor" stroke-width="1" opacity="0.5"/><line x1="130" y1="12" x2="195" y2="12" stroke="currentColor" stroke-width="1" opacity="0.5"/><path d="M100 2l3 7.5h8l-6.5 4.7 2.5 7.6L100 17l-7 4.8 2.5-7.6L89 9.5h8z"/><circle cx="76" cy="12" r="2" opacity="0.4"/><circle cx="124" cy="12" r="2" opacity="0.4"/><circle cx="85" cy="12" r="1.5" opacity="0.3"/><circle cx="115" cy="12" r="1.5" opacity="0.3"/></svg>`,
  },

  // ── Frame Illustrations ───────────────────────────────────────
  {
    id: "illust-arch-frame",
    name: "Arch Frame",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" fill="currentColor"><rect x="5" y="5" width="110" height="150" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 15h90v80c0 30-20 50-45 50s-45-20-45-50z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 22h76v65c0 25-17 42-38 42s-38-17-38-42z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="60" cy="55" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2"/><circle cx="60" cy="55" r="5" opacity="0.08"/><rect x="10" y="130" width="100" height="1" opacity="0.2"/><rect x="10" y="140" width="100" height="1" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-double-arch-frame",
    name: "Double Arch Frame",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 140" fill="currentColor"><rect x="5" y="5" width="150" height="130" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15h55v65c0 20-12 35-27.5 35S15 100 15 80z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M90 15h55v65c0 20-12 35-27.5 35S90 100 90 80z" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="82" y="15" width="2" height="105" opacity="0.3"/><circle cx="42.5" cy="45" r="8" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><circle cx="117.5" cy="45" r="8" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><rect x="15" y="120" width="130" height="1" opacity="0.2"/></svg>`,
  },
  {
    id: "illust-ornate-frame",
    name: "Ornate Corner Frame",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="currentColor"><rect x="10" y="10" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2"/><rect x="16" y="16" width="88" height="88" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M10 30h8v-12h12v-8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M110 30h-8v-12h-12v-8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 90h8v12h12v8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M110 90h-8v12h-12v8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="55" y="5" width="10" height="10" transform="rotate(45 60 10)" opacity="0.3"/><rect x="55" y="105" width="10" height="10" transform="rotate(45 60 110)" opacity="0.3"/><rect x="0" y="55" width="10" height="10" transform="rotate(45 5 60)" opacity="0.3"/><rect x="105" y="55" width="10" height="10" transform="rotate(45 110 60)" opacity="0.3"/></svg>`,
  },

  // ── Additional Illustrations ──────────────────────────────────
  {
    id: "illust-dome-interior",
    name: "Dome Interior View",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" fill="currentColor"><circle cx="70" cy="70" r="65" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="70" cy="70" r="55" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="70" cy="70" r="40" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="70" cy="70" r="22" fill="none" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="70" cy="70" r="8" opacity="0.15"/><path d="M70 5v130M5 70h130" stroke="currentColor" stroke-width="0.5" opacity="0.1"/><path d="M24 24l92 92M116 24l-92 92" stroke="currentColor" stroke-width="0.5" opacity="0.1"/><path d="M70 15l4 12-4-3-4 3z" opacity="0.3"/><path d="M70 125l4-12-4 3-4-3z" opacity="0.3"/><path d="M15 70l12 4-3-4 3-4z" opacity="0.3"/><path d="M125 70l-12 4 3-4-3-4z" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-oil-lamp",
    name: "Traditional Oil Lamp",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 120" fill="currentColor"><path d="M40 15c-3-8-2-12 0-14 2 2 3 6 0 14z" opacity="0.4"/><ellipse cx="40" cy="18" rx="6" ry="4" opacity="0.6"/><path d="M30 22h20v6H30z" rx="2"/><path d="M25 28c0 0-8 20-8 40s5 20 5 20h36c0 0 5 0 5-20s-8-40-8-40z"/><path d="M25 48h30" stroke="currentColor" stroke-width="0.5" fill="none" opacity="0.3"/><path d="M22 60h36" stroke="currentColor" stroke-width="0.5" fill="none" opacity="0.3"/><path d="M22 72h36" stroke="currentColor" stroke-width="0.5" fill="none" opacity="0.3"/><rect x="30" y="88" width="20" height="4" rx="2"/><rect x="28" y="92" width="24" height="5" rx="2.5" opacity="0.8"/><ellipse cx="40" cy="105" rx="18" ry="8" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-scroll",
    name: "Islamic Scroll",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 160" fill="currentColor"><ellipse cx="25" cy="20" rx="12" ry="18"/><ellipse cx="115" cy="20" rx="12" ry="18"/><rect x="25" y="15" width="90" height="10"/><rect x="20" y="25" width="100" height="110" rx="2" opacity="0.7"/><rect x="30" y="40" width="80" height="1" opacity="0.2"/><rect x="30" y="52" width="80" height="1" opacity="0.2"/><rect x="30" y="64" width="80" height="1" opacity="0.2"/><rect x="30" y="76" width="80" height="1" opacity="0.2"/><rect x="30" y="88" width="80" height="1" opacity="0.2"/><rect x="30" y="100" width="80" height="1" opacity="0.2"/><rect x="30" y="112" width="60" height="1" opacity="0.2"/><ellipse cx="25" cy="140" rx="12" ry="18"/><ellipse cx="115" cy="140" rx="12" ry="18"/><rect x="25" y="135" width="90" height="10" opacity="0.7"/></svg>`,
  },
  {
    id: "illust-wreath",
    name: "Islamic Wreath Frame",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" fill="currentColor"><circle cx="70" cy="70" r="60" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="70" cy="70" r="52" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><path d="M70 12c-5 8-15 10-20 8 3 5 12 5 18 0z" opacity="0.5"/><path d="M70 12c5 8 15 10 20 8-3 5-12 5-18 0z" opacity="0.5"/><path d="M128 70c-8-5-10-15-8-20-5 3-5 12 0 18z" opacity="0.5"/><path d="M128 70c-8 5-10 15-8 20-5-3-5-12 0-18z" opacity="0.5"/><path d="M70 128c-5-8-15-10-20-8 3-5 12-5 18 0z" opacity="0.5"/><path d="M70 128c5-8 15-10 20-8-3-5-12-5-18 0z" opacity="0.5"/><path d="M12 70c8-5 10-15 8-20 5 3 5 12 0 18z" opacity="0.5"/><path d="M12 70c8 5 10 15 8 20 5-3 5-12 0-18z" opacity="0.5"/><circle cx="70" cy="12" r="3" opacity="0.4"/><circle cx="128" cy="70" r="3" opacity="0.4"/><circle cx="70" cy="128" r="3" opacity="0.4"/><circle cx="12" cy="70" r="3" opacity="0.4"/></svg>`,
  },
  {
    id: "illust-arabesque-panel",
    name: "Arabesque Panel",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" fill="currentColor"><rect x="5" y="5" width="110" height="170" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="12" y="12" width="96" height="156" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="60" cy="50" r="25" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="60" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="60" cy="50" r="5" opacity="0.12"/><path d="M35 50h50M60 25v50" stroke="currentColor" stroke-width="0.5" opacity="0.15"/><circle cx="60" cy="110" r="25" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="60" cy="110" r="15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="60" cy="110" r="5" opacity="0.12"/><path d="M35 110h50M60 85v50" stroke="currentColor" stroke-width="0.5" opacity="0.15"/><path d="M60 75v-1M60 85v-1" stroke="currentColor" stroke-width="1" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-dome-skyline",
    name: "Multiple Domes Skyline",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90" fill="currentColor"><rect x="0" y="65" width="260" height="25"/><path d="M40 65c0-18 12-30 25-30s25 12 25 30z" opacity="0.9"/><circle cx="65" cy="33" r="2.5"/><path d="M100 65c0-22 15-38 30-38s30 16 30 38z" opacity="0.9"/><circle cx="130" cy="25" r="3"/><line x1="130" y1="22" x2="130" y2="14" stroke="currentColor" stroke-width="1.5"/><path d="M180 65c0-15 10-26 20-26s20 11 20 26z" opacity="0.9"/><circle cx="200" cy="37" r="2"/><path d="M230 65c0-12 8-20 15-20s15 8 15 20z" opacity="0.8"/><path d="M10 65c0-12 8-20 15-20s15 8 15 20z" opacity="0.8"/><rect x="55" y="40" width="4" height="25" opacity="0.6"/><rect x="150" y="35" width="3" height="30" opacity="0.5"/></svg>`,
  },
  {
    id: "illust-candle-row",
    name: "Candle Row",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80" fill="currentColor"><g opacity="0.8"><rect x="22" y="35" width="8" height="35" rx="2"/><path d="M26 35c-2-5-1.5-10 0-12 1.5 2 2 7 0 12z" opacity="0.5"/><ellipse cx="26" cy="72" rx="12" ry="4" opacity="0.15"/></g><g><rect x="56" y="25" width="8" height="45" rx="2"/><path d="M60 25c-2-5-1.5-10 0-12 1.5 2 2 7 0 12z" opacity="0.5"/><ellipse cx="60" cy="72" rx="12" ry="4" opacity="0.15"/></g><g opacity="0.9"><rect x="90" y="20" width="10" height="50" rx="2"/><path d="M95 20c-2.5-6-2-12 0-15 2 3 2.5 9 0 15z" opacity="0.5"/><ellipse cx="95" cy="72" rx="14" ry="5" opacity="0.15"/></g><g><rect x="126" y="25" width="8" height="45" rx="2"/><path d="M130 25c-2-5-1.5-10 0-12 1.5 2 2 7 0 12z" opacity="0.5"/><ellipse cx="130" cy="72" rx="12" ry="4" opacity="0.15"/></g><g opacity="0.8"><rect x="160" y="35" width="8" height="35" rx="2"/><path d="M164 35c-2-5-1.5-10 0-12 1.5 2 2 7 0 12z" opacity="0.5"/><ellipse cx="164" cy="72" rx="12" ry="4" opacity="0.15"/></g></svg>`,
  },
  {
    id: "illust-geometric-tile",
    name: "Geometric Tile",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="5" y="5" width="90" height="90" fill="none" stroke="currentColor" stroke-width="2"/><rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(45 50 50)"/><rect x="33" y="33" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5" transform="rotate(45 50 50)"/><path d="M5 5l90 90M95 5l-90 90" stroke="currentColor" stroke-width="0.5" opacity="0.15"/><path d="M50 5v90M5 50h90" stroke="currentColor" stroke-width="0.5" opacity="0.15"/><circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="50" r="4" opacity="0.15"/><circle cx="5" cy="5" r="3" opacity="0.2"/><circle cx="95" cy="5" r="3" opacity="0.2"/><circle cx="5" cy="95" r="3" opacity="0.2"/><circle cx="95" cy="95" r="3" opacity="0.2"/></svg>`,
  },
  {
    id: "illust-fountain",
    name: "Islamic Fountain",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 130" fill="currentColor"><path d="M70 20c0-10 2-18 0-20 -2 2-2 10 0 20z" opacity="0.3"/><path d="M70 25c-4-8-12-12-18-10 4 4 10 8 16 12z" opacity="0.25"/><path d="M70 25c4-8 12-12 18-10-4 4-10 8-16 12z" opacity="0.25"/><ellipse cx="70" cy="35" rx="30" ry="10" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="70" cy="35" rx="30" ry="10" opacity="0.15"/><rect x="65" y="42" width="10" height="20"/><ellipse cx="70" cy="65" rx="45" ry="12" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="70" cy="65" rx="45" ry="12" opacity="0.1"/><rect x="62" y="75" width="16" height="25" rx="2"/><ellipse cx="70" cy="105" rx="60" ry="15" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="70" cy="105" rx="60" ry="15" opacity="0.08"/><rect x="10" y="115" width="120" height="8" rx="2" opacity="0.5"/></svg>`,
  },
  {
    id: "illust-crescent-ornate",
    name: "Ornate Crescent",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="currentColor"><circle cx="55" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="55" cy="60" r="45"/><circle cx="72" cy="48" r="40" fill="white"/><circle cx="55" cy="60" r="42" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><path d="M90 30l2.5 7.7h8.1l-6.5 4.8 2.5 7.7-6.6-4.7-6.5 4.7 2.5-7.7-6.6-4.8h8.1z" opacity="0.8"/><circle cx="30" cy="25" r="2" opacity="0.3"/><circle cx="20" cy="50" r="1.5" opacity="0.2"/><circle cx="15" cy="75" r="2" opacity="0.25"/><circle cx="25" cy="95" r="1.5" opacity="0.2"/><circle cx="50" cy="105" r="1.5" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-hanging-stars",
    name: "Hanging Stars",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" fill="currentColor"><line x1="30" y1="0" x2="30" y2="30" stroke="currentColor" stroke-width="1"/><path d="M30 30l3 9h9.5l-7.7 5.6 3 9-7.8-5.7-7.8 5.7 3-9-7.7-5.6h9.5z" opacity="0.8"/><line x1="70" y1="0" x2="70" y2="20" stroke="currentColor" stroke-width="1"/><path d="M70 20l2.5 7.5h8l-6.5 4.7 2.5 7.5-6.5-4.7-6.5 4.7 2.5-7.5-6.5-4.7h8z" opacity="0.7"/><line x1="110" y1="0" x2="110" y2="35" stroke="currentColor" stroke-width="1"/><path d="M110 35l3.5 10.5h11l-9 6.5 3.5 10.5-9-6.5-9 6.5 3.5-10.5-9-6.5h11z" opacity="0.9"/><line x1="150" y1="0" x2="150" y2="25" stroke="currentColor" stroke-width="1"/><path d="M150 25l2.5 7.5h8l-6.5 4.7 2.5 7.5-6.5-4.7-6.5 4.7 2.5-7.5-6.5-4.7h8z" opacity="0.6"/><line x1="185" y1="0" x2="185" y2="15" stroke="currentColor" stroke-width="1"/><path d="M185 15l2 6h6.3l-5.2 3.7 2 6-5.1-3.7-5.1 3.7 2-6-5.2-3.7h6.3z" opacity="0.7"/></svg>`,
  },
  {
    id: "illust-pillar-pair",
    name: "Islamic Pillar Pair",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 180" fill="currentColor"><rect x="15" y="15" width="30" height="6" rx="2"/><rect x="12" y="21" width="36" height="8" rx="2" opacity="0.8"/><rect x="20" y="29" width="20" height="130"/><rect x="22" y="55" width="16" height="3" rx="1" opacity="0.3"/><rect x="22" y="95" width="16" height="3" rx="1" opacity="0.3"/><rect x="22" y="135" width="16" height="3" rx="1" opacity="0.3"/><rect x="12" y="159" width="36" height="8" rx="2" opacity="0.8"/><rect x="15" y="167" width="30" height="6" rx="2"/><rect x="115" y="15" width="30" height="6" rx="2"/><rect x="112" y="21" width="36" height="8" rx="2" opacity="0.8"/><rect x="120" y="29" width="20" height="130"/><rect x="122" y="55" width="16" height="3" rx="1" opacity="0.3"/><rect x="122" y="95" width="16" height="3" rx="1" opacity="0.3"/><rect x="122" y="135" width="16" height="3" rx="1" opacity="0.3"/><rect x="112" y="159" width="36" height="8" rx="2" opacity="0.8"/><rect x="115" y="167" width="30" height="6" rx="2"/><path d="M48 15c0-5 20-12 32-12s32 7 32 12" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-calligraphy-frame",
    name: "Calligraphy Frame",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" fill="currentColor"><path d="M80 10c-35 0-65 15-65 35v110c0 20 30 35 65 35s65-15 65-35V45c0-20-30-35-65-35z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M80 22c-28 0-52 12-52 28v98c0 16 24 28 52 28s52-12 52-28V50c0-16-24-28-52-28z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="80" cy="35" r="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="80" cy="165" r="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><rect x="40" y="60" width="80" height="1" opacity="0.15"/><rect x="40" y="80" width="80" height="1" opacity="0.15"/><rect x="40" y="100" width="80" height="1" opacity="0.15"/><rect x="40" y="120" width="80" height="1" opacity="0.15"/><rect x="40" y="140" width="80" height="1" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-minaret-pair",
    name: "Twin Minarets",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 170" fill="currentColor"><rect x="15" y="50" width="16" height="110" rx="1"/><rect x="10" y="45" width="26" height="8" rx="2"/><rect x="8" y="78" width="30" height="3" rx="1" opacity="0.4"/><rect x="8" y="110" width="30" height="3" rx="1" opacity="0.4"/><path d="M23 45c-7 0-12-9-12-16s5-16 12-16 12 9 12 16-5 16-12 16z"/><circle cx="23" cy="10" r="3.5"/><line x1="23" y1="6.5" x2="23" y2="0" stroke="currentColor" stroke-width="1.5"/><rect x="109" y="50" width="16" height="110" rx="1"/><rect x="104" y="45" width="26" height="8" rx="2"/><rect x="102" y="78" width="30" height="3" rx="1" opacity="0.4"/><rect x="102" y="110" width="30" height="3" rx="1" opacity="0.4"/><path d="M117 45c-7 0-12-9-12-16s5-16 12-16 12 9 12 16-5 16-12 16z"/><circle cx="117" cy="10" r="3.5"/><line x1="117" y1="6.5" x2="117" y2="0" stroke="currentColor" stroke-width="1.5"/><path d="M31 50h78" stroke="currentColor" stroke-width="1" opacity="0.2"/></svg>`,
  },
  {
    id: "illust-chain-border",
    name: "Connected Circles Border",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" fill="currentColor"><circle cx="15" cy="15" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="15" cy="15" r="4" opacity="0.2"/><circle cx="50" cy="15" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="15" r="4" opacity="0.2"/><circle cx="85" cy="15" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="85" cy="15" r="4" opacity="0.2"/><circle cx="120" cy="15" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="120" cy="15" r="5" opacity="0.25"/><circle cx="155" cy="15" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="155" cy="15" r="4" opacity="0.2"/><circle cx="190" cy="15" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="190" cy="15" r="4" opacity="0.2"/><line x1="25" y1="15" x2="40" y2="15" stroke="currentColor" stroke-width="1" opacity="0.4"/><line x1="60" y1="15" x2="75" y2="15" stroke="currentColor" stroke-width="1" opacity="0.4"/><line x1="95" y1="15" x2="108" y2="15" stroke="currentColor" stroke-width="1" opacity="0.4"/><line x1="132" y1="15" x2="145" y2="15" stroke="currentColor" stroke-width="1" opacity="0.4"/><line x1="165" y1="15" x2="180" y2="15" stroke="currentColor" stroke-width="1" opacity="0.4"/></svg>`,
  },
  {
    id: "illust-islamic-window-twin",
    name: "Twin Arched Windows",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150" fill="currentColor"><rect x="5" y="5" width="150" height="140" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 20h55v60c0 18-12 30-27.5 30S15 98 15 80z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M90 20h55v60c0 18-12 30-27.5 30S90 98 90 80z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M22 28h41v48c0 14-9 24-20.5 24S22 90 22 76z" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><path d="M97 28h41v48c0 14-9 24-20.5 24S97 90 97 76z" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="42.5" cy="50" r="6" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><circle cx="117.5" cy="50" r="6" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><rect x="82" y="20" width="2" height="110" opacity="0.3"/><rect x="15" y="130" width="130" height="1" opacity="0.15"/></svg>`,
  },
  {
    id: "illust-book-stand",
    name: "Book on Carved Stand",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 140" fill="currentColor"><path d="M35 110l30-25 30 25z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 110l15-12 15 12z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><line x1="65" y1="85" x2="65" y2="60" stroke="currentColor" stroke-width="2"/><path d="M25 55c0-6 15-15 38-15h4c23 0 38 9 38 15v8H25z" opacity="0.8"/><path d="M25 63h80v25c0 4-15 8-40 8s-40-4-40-8z" opacity="0.6"/><path d="M65 48v45" stroke="currentColor" stroke-width="1" opacity="0.25"/><rect x="32" y="70" width="25" height="1" opacity="0.25"/><rect x="73" y="70" width="25" height="1" opacity="0.25"/><rect x="34" y="77" width="20" height="1" opacity="0.2"/><rect x="76" y="77" width="20" height="1" opacity="0.2"/><circle cx="65" cy="48" r="4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M25 120h80" stroke="currentColor" stroke-width="1.5" opacity="0.2"/></svg>`,
  },
  {
    id: "illust-arabesque-border",
    name: "Arabesque Border",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 40" fill="currentColor"><path d="M0 20h240" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M0 15h240" stroke="currentColor" stroke-width="0.5" opacity="0.15"/><path d="M0 25h240" stroke="currentColor" stroke-width="0.5" opacity="0.15"/><circle cx="30" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><circle cx="30" cy="20" r="3" opacity="0.2"/><circle cx="90" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><circle cx="90" cy="20" r="3" opacity="0.2"/><circle cx="150" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><circle cx="150" cy="20" r="3" opacity="0.2"/><circle cx="210" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><circle cx="210" cy="20" r="3" opacity="0.2"/><rect x="55" y="16" width="8" height="8" transform="rotate(45 59 20)" opacity="0.3"/><rect x="115" y="16" width="8" height="8" transform="rotate(45 119 20)" opacity="0.3"/><rect x="175" y="16" width="8" height="8" transform="rotate(45 179 20)" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-islamic-garden",
    name: "Islamic Garden Scene",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" fill="currentColor"><rect x="0" y="75" width="200" height="25" opacity="0.3"/><path d="M100 75V55" stroke="currentColor" stroke-width="3"/><path d="M100 55c-5-12-18-18-28-15 8 2 18 8 25 18z" opacity="0.7"/><path d="M100 55c5-12 18-18 28-15-8 2-18 8-25 18z" opacity="0.7"/><path d="M100 50c-3-15-12-22-20-20 6 3 14 10 18 22z" opacity="0.5"/><path d="M100 50c3-15 12-22 20-20-6 3-14 10-18 22z" opacity="0.5"/><path d="M40 75V60" stroke="currentColor" stroke-width="2"/><path d="M40 60c-4-10-12-14-18-12 5 1 12 6 16 14z" opacity="0.5"/><path d="M40 60c4-10 12-14 18-12-5 1-12 6-16 14z" opacity="0.5"/><path d="M160 75V60" stroke="currentColor" stroke-width="2"/><path d="M160 60c-4-10-12-14-18-12 5 1 12 6 16 14z" opacity="0.5"/><path d="M160 60c4-10 12-14 18-12-5 1-12 6-16 14z" opacity="0.5"/><circle cx="55" cy="65" r="4" opacity="0.15"/><circle cx="145" cy="68" r="3" opacity="0.12"/><circle cx="85" cy="70" r="2.5" opacity="0.1"/><circle cx="120" cy="72" r="2" opacity="0.1"/></svg>`,
  },
  {
    id: "illust-eight-point-star",
    name: "Eight-Point Star",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="25" y="25" width="50" height="50" transform="rotate(45 50 50)" fill="none" stroke="currentColor" stroke-width="2"/><rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="18" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="50" r="3" opacity="0.2"/><circle cx="50" cy="15" r="2.5" opacity="0.3"/><circle cx="50" cy="85" r="2.5" opacity="0.3"/><circle cx="15" cy="50" r="2.5" opacity="0.3"/><circle cx="85" cy="50" r="2.5" opacity="0.3"/></svg>`,
  },
  {
    id: "illust-quran-verse-frame",
    name: "Verse Display Frame",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120" fill="currentColor"><rect x="5" y="5" width="170" height="110" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="12" y="12" width="156" height="96" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M5 30h8v-17h17v-8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M175 30h-8v-17h-17v-8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 90h8v17h17v8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M175 90h-8v17h-17v8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="90" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="90" cy="110" r="4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><rect x="30" y="40" width="120" height="1" opacity="0.1"/><rect x="30" y="55" width="120" height="1" opacity="0.1"/><rect x="30" y="70" width="120" height="1" opacity="0.1"/><rect x="30" y="85" width="100" height="1" opacity="0.1"/></svg>`,
  },

  // ============================================================
  // --- NEW: HANGING LANTERNS ---
  // ============================================================
  {
    id: "lantern-hanging-ornate",
    name: "Ornate Hanging Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 120" fill="currentColor"><line x1="30" y1="0" x2="30" y2="20" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M22 20h16l2 5H20z" opacity="0.6"/><path d="M20 25Q18 50 22 70h16Q26 50 24 25z" fill="currentColor" opacity="0.15" stroke="currentColor" stroke-width="0.8"/><ellipse cx="30" cy="47" rx="5" ry="15" fill="currentColor" opacity="0.08"/><path d="M22 70h16l-3 8h-10z" opacity="0.5"/><circle cx="30" cy="82" r="3" opacity="0.3"/></svg>`,
  },
  {
    id: "lantern-moroccan",
    name: "Moroccan Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100" fill="currentColor"><line x1="30" y1="0" x2="30" y2="15" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><circle cx="30" cy="17" r="3" opacity="0.5"/><path d="M20 20h20v5l5 15v20l-5 15v5H20v-5l-5-15V40l5-15z" fill="currentColor" opacity="0.12" stroke="currentColor" stroke-width="1"/><rect x="25" y="35" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.3"/><rect x="25" y="50" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.3"/><path d="M26 80h8l-2 5h-4z" opacity="0.4"/></svg>`,
  },
  {
    id: "lantern-trio",
    name: "Triple Hanging Lanterns",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100" fill="currentColor"><g opacity="0.8"><line x1="25" y1="0" x2="25" y2="15" stroke="currentColor" stroke-width="1"/><path d="M18 15h14l2 4H16z" opacity="0.5"/><path d="M16 19Q14 38 18 52h14Q24 38 22 19z" opacity="0.12" stroke="currentColor" stroke-width="0.6"/><path d="M18 52h14l-2 5h-10z" opacity="0.4"/></g><g><line x1="60" y1="0" x2="60" y2="10" stroke="currentColor" stroke-width="1.5"/><path d="M50 10h20l3 5H47z" opacity="0.5"/><path d="M47 15Q44 42 50 62h20Q66 42 63 15z" opacity="0.15" stroke="currentColor" stroke-width="0.8"/><path d="M50 62h20l-4 6h-12z" opacity="0.4"/><circle cx="60" cy="72" r="2.5" opacity="0.3"/></g><g opacity="0.8"><line x1="95" y1="0" x2="95" y2="18" stroke="currentColor" stroke-width="1"/><path d="M88 18h14l2 4H86z" opacity="0.5"/><path d="M86 22Q84 40 88 54h14Q94 40 92 22z" opacity="0.12" stroke="currentColor" stroke-width="0.6"/><path d="M88 54h14l-2 5h-10z" opacity="0.4"/></g></svg>`,
  },

  // ============================================================
  // --- NEW: HORSESHOE ARCHES ---
  // ============================================================
  {
    id: "arch-horseshoe",
    name: "Horseshoe Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="currentColor"><path d="M10 120V50c0-25 15-42 40-42s40 17 40 42v70" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 120V52c0-20 12-35 32-35s32 15 32 35v68" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="40" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2"/></svg>`,
  },
  {
    id: "arch-pointed",
    name: "Pointed Islamic Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130" fill="currentColor"><path d="M10 130V60C10 30 30 5 50 5S90 30 90 60v70" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M20 130V62C20 35 33 12 50 12S80 35 80 62v68" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="35" r="6" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.25"/></svg>`,
  },
  {
    id: "arch-triple",
    name: "Triple Arch Colonnade",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 100" fill="currentColor"><rect x="0" y="0" width="180" height="8" opacity="0.4"/><rect x="0" y="92" width="180" height="8" opacity="0.4"/><rect x="5" y="8" width="6" height="84" opacity="0.5"/><rect x="55" y="8" width="6" height="84" opacity="0.5"/><rect x="119" y="8" width="6" height="84" opacity="0.5"/><rect x="169" y="8" width="6" height="84" opacity="0.5"/><path d="M11 8v45c0 12 8 20 22 20s22-8 22-20V8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/><path d="M61 8v45c0 12 14 20 28 20s28-8 28-20V8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/><path d="M125 8v45c0 12 8 20 22 20s22-8 22-20V8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/></svg>`,
  },

  // ============================================================
  // --- NEW: MOSQUE SKYLINES ---
  // ============================================================
  {
    id: "skyline-mosque-panorama",
    name: "Mosque Panorama Skyline",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 60" fill="currentColor"><path d="M0 60V45h12v-5l5-4 5 4v5h10V35l3-2 3-8 3 8 3 2v10h8V30l8-6 8 6v15h15V25l3-3 8-15 8 15 3 3v20h12V35l5-4 5 4v10h20V30l6-5 6 5v15h8V35l3-2 6-12 6 12 3 2v10h18V30l5-3 5 3v15h15V35l4-3 8-12 8 12 4 3v10h10v15H0z" opacity="0.8"/></svg>`,
  },
  {
    id: "skyline-minaret-pair",
    name: "Minaret Pair with Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120" fill="currentColor"><rect x="10" y="30" width="10" height="90" opacity="0.6"/><path d="M8 30l7-20 7 20z" opacity="0.7"/><circle cx="15" cy="12" r="2" opacity="0.5"/><rect x="120" y="30" width="10" height="90" opacity="0.6"/><path d="M118 30l7-20 7 20z" opacity="0.7"/><circle cx="125" cy="12" r="2" opacity="0.5"/><path d="M30 120V70c0-30 25-50 40-50s40 20 40 50v50z" opacity="0.4"/><path d="M40 120V75c0-25 18-40 30-40s30 15 30 40v45z" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/></svg>`,
  },

  // ============================================================
  // --- NEW: ARABESQUE CORNERS ---
  // ============================================================
  {
    id: "corner-arabesque-floral",
    name: "Floral Arabesque Corner",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="currentColor"><path d="M0 0Q25 5 40 25Q55 5 80 0" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><path d="M0 0Q5 25 25 40Q5 55 0 80" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="20" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="20" cy="20" r="3" opacity="0.15"/></svg>`,
  },
  {
    id: "corner-geometric",
    name: "Geometric Corner",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" fill="currentColor"><path d="M0 0h60" stroke="currentColor" stroke-width="2" opacity="0.4"/><path d="M0 0v60" stroke="currentColor" stroke-width="2" opacity="0.4"/><rect x="3" y="3" width="12" height="12" transform="rotate(45 9 9)" opacity="0.3"/><rect x="20" y="3" width="6" height="6" transform="rotate(45 23 6)" opacity="0.2"/><rect x="3" y="20" width="6" height="6" transform="rotate(45 6 23)" opacity="0.2"/></svg>`,
  },

  // ============================================================
  // --- NEW: 8-POINTED STAR VARIATIONS ---
  // ============================================================
  {
    id: "star-8point-geometric",
    name: "Geometric 8-Point Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" fill="none" stroke="currentColor" stroke-width="2"/><rect x="22" y="22" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/><circle cx="50" cy="50" r="4" opacity="0.2"/></svg>`,
  },
  {
    id: "star-hexagram",
    name: "Hexagram Star",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,10 78,75 22,75" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/><polygon points="50,90 22,25 78,25" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/><circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="50" r="5" opacity="0.15"/></svg>`,
  },

  // ============================================================
  // --- NEW: ORNAMENTAL DIVIDERS ---
  // ============================================================
  {
    id: "divider-arabesque",
    name: "Arabesque Divider",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 30" fill="currentColor"><line x1="0" y1="15" x2="75" y2="15" stroke="currentColor" stroke-width="1" opacity="0.3"/><line x1="125" y1="15" x2="200" y2="15" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M100 0L108 7.5 115 5 112 12.5 120 15 112 17.5 115 25 108 22.5 100 30 92 22.5 85 25 88 17.5 80 15 88 12.5 85 5 92 7.5z" opacity="0.6"/><circle cx="100" cy="15" r="4" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.3"/><circle cx="65" cy="15" r="2" opacity="0.2"/><circle cx="135" cy="15" r="2" opacity="0.2"/></svg>`,
  },
  {
    id: "divider-gold-ornate",
    name: "Gold Ornate Divider",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 20" fill="currentColor"><line x1="0" y1="10" x2="200" y2="10" stroke="currentColor" stroke-width="0.5" opacity="0.25"/><circle cx="100" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><rect x="96" y="6" width="8" height="8" transform="rotate(45 100 10)" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.3"/><circle cx="100" cy="10" r="2" opacity="0.3"/><rect x="8" y="8" width="4" height="4" transform="rotate(45 10 10)" opacity="0.25"/><rect x="188" y="8" width="4" height="4" transform="rotate(45 190 10)" opacity="0.25"/></svg>`,
  },
  {
    id: "divider-floral-vine",
    name: "Floral Vine Divider",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 30" fill="currentColor"><path d="M0 15Q25 5 50 15Q75 25 100 15Q125 5 150 15Q175 25 200 15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="11" r="3" opacity="0.2"/><circle cx="100" cy="15" r="4" opacity="0.25"/><circle cx="150" cy="11" r="3" opacity="0.2"/></svg>`,
  },

  // ============================================================
  // --- NEW: GEOMETRIC TILES ---
  // ============================================================
  {
    id: "tile-tessellation",
    name: "Tessellation Tile",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="2" y="2" width="96" height="96" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 2L98 50L50 98L2 50z" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M30 50L50 30L70 50L50 70z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.25"/></svg>`,
  },
  {
    id: "tile-muqarnas",
    name: "Muqarnas Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M0 50L25 25L50 0L75 25L100 50L75 75L50 100L25 75z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M25 25L50 50L25 75" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><path d="M75 25L50 50L75 75" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="50" r="6" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/></svg>`,
  },

  // ============================================================
  // --- NEW: PRAYER-RELATED ---
  // ============================================================
  {
    id: "prayer-mat-design",
    name: "Prayer Mat",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130" fill="currentColor"><rect x="5" y="10" width="90" height="110" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="15" width="80" height="100" rx="1" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M20 15v40c0 15 12 25 30 25s30-10 30-25V15" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="50" cy="45" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/><circle cx="50" cy="45" r="3" opacity="0.15"/></svg>`,
  },
  {
    id: "tasbih-beads",
    name: "Tasbih Prayer Beads",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="currentColor"><ellipse cx="50" cy="55" rx="35" ry="40" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="15" r="5" opacity="0.6"/><circle cx="35" cy="18" r="4" opacity="0.5"/><circle cx="22" cy="28" r="4" opacity="0.5"/><circle cx="17" cy="42" r="4" opacity="0.5"/><circle cx="16" cy="57" r="4" opacity="0.5"/><circle cx="20" cy="72" r="4" opacity="0.5"/><circle cx="28" cy="84" r="4" opacity="0.5"/><circle cx="40" cy="92" r="4" opacity="0.5"/><circle cx="50" cy="95" r="5" opacity="0.6"/><circle cx="60" cy="92" r="4" opacity="0.5"/><circle cx="72" cy="84" r="4" opacity="0.5"/><circle cx="80" cy="72" r="4" opacity="0.5"/><circle cx="84" cy="57" r="4" opacity="0.5"/><circle cx="83" cy="42" r="4" opacity="0.5"/><circle cx="78" cy="28" r="4" opacity="0.5"/><circle cx="65" cy="18" r="4" opacity="0.5"/><line x1="50" y1="10" x2="50" y2="0" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M46 0h8l-1 4h-6z" opacity="0.4"/></svg>`,
  },
  {
    id: "mihrab-niche",
    name: "Mihrab Prayer Niche",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 120" fill="currentColor"><path d="M5 120V50C5 22 20 5 40 5S75 22 75 50v70" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 120V52C12 28 24 12 40 12S68 28 68 52v68" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="40" cy="35" r="8" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/><circle cx="40" cy="35" r="3" opacity="0.15"/></svg>`,
  },

  // ============================================================
  // --- NEW: ARABIAN ARCHES & DOORS ---
  // ============================================================
  {
    id: "arch-horseshoe",
    name: "Horseshoe Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="currentColor"><path d="M10 120V50c0-25 18-42 40-42s40 17 40 42v70" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 120V52c0-22 16-38 35-38s35 16 35 38v68" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M10 50c0-25 18-42 40-42s40 17 40 42" fill="currentColor" opacity="0.04"/><circle cx="50" cy="30" r="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2"/></svg>`,
  },
  {
    id: "arch-pointed",
    name: "Pointed Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130" fill="currentColor"><path d="M10 130V60C10 25 28 8 50 3C72 8 90 25 90 60v70" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 130V62C18 30 33 15 50 10C67 15 82 30 82 62v68" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="50" cy="25" r="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2"/><circle cx="50" cy="25" r="2" opacity="0.15"/></svg>`,
  },
  {
    id: "arch-multifoil",
    name: "Multifoil Arch",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="currentColor"><path d="M10 120V55Q10 45 18 38Q22 30 30 28Q38 20 50 18Q62 20 70 28Q78 30 82 38Q90 45 90 55v65" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 120V58Q15 48 22 42Q25 35 32 33Q39 25 50 23Q61 25 68 33Q75 35 78 42Q85 48 85 58v62" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.25"/></svg>`,
  },
  {
    id: "door-arabian",
    name: "Arabian Door",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 120" fill="currentColor"><rect x="5" y="40" width="70" height="75" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 40C5 15 22 5 40 5S75 15 75 40" fill="none" stroke="currentColor" stroke-width="2"/><line x1="40" y1="40" x2="40" y2="115" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><circle cx="32" cy="78" r="3" opacity="0.4"/><circle cx="48" cy="78" r="3" opacity="0.4"/><circle cx="40" cy="20" r="4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/></svg>`,
  },

  // ============================================================
  // --- NEW: ISLAMIC GEOMETRIC PATTERNS ---
  // ============================================================
  {
    id: "pattern-zellige",
    name: "Zellige Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="50,20 80,35 80,65 50,80 20,65 20,35" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.4"/><line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" stroke-width="0.5" opacity="0.2"/><line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" stroke-width="0.5" opacity="0.2"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/></svg>`,
  },
  {
    id: "pattern-girih",
    name: "Girih Tile",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><path d="M50 5L95 27.5V72.5L50 95L5 72.5V27.5z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M50 5L50 95M5 27.5L95 72.5M95 27.5L5 72.5" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.2"/><circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M50 35l-13 7.5v15l13 7.5l13-7.5v-15z" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.4"/></svg>`,
  },
  {
    id: "pattern-rub-el-hizb",
    name: "Rub el Hizb",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><rect x="18" y="18" width="64" height="64" transform="rotate(0 50 50)" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="50" r="5" opacity="0.2"/></svg>`,
  },
  {
    id: "pattern-hexagonal",
    name: "Hexagonal Pattern",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="50,20 78,35 78,65 50,80 22,65 22,35" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><polygon points="50,35 63,42.5 63,57.5 50,65 37,57.5 37,42.5" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="50" cy="50" r="5" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.2"/></svg>`,
  },

  // ============================================================
  // --- NEW: DOMES & MINARETS ---
  // ============================================================
  {
    id: "dome-onion",
    name: "Onion Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100" fill="currentColor"><path d="M40 10C25 10 15 30 15 50C15 65 25 75 40 75S65 65 65 50C65 30 55 10 40 10z" fill="currentColor" opacity="0.08"/><path d="M40 10C25 10 15 30 15 50C15 65 25 75 40 75S65 65 65 50C65 30 55 10 40 10z" fill="none" stroke="currentColor" stroke-width="2"/><rect x="25" y="73" width="30" height="8" rx="1" opacity="0.4"/><path d="M40 5l-3 5h6z" opacity="0.6"/><line x1="40" y1="2" x2="40" y2="10" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><rect x="15" y="81" width="50" height="15" rx="2" opacity="0.1"/></svg>`,
  },
  {
    id: "minaret-tall",
    name: "Tall Minaret",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 140" fill="currentColor"><rect x="12" y="20" width="16" height="110" rx="1" opacity="0.12"/><rect x="12" y="20" width="16" height="110" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 22h20" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><path d="M8 60h24" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M8 95h24" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M20 5c-5 0-8 5-8 12h16c0-7-3-12-8-12z" opacity="0.6"/><line x1="20" y1="0" x2="20" y2="5" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><rect x="5" y="128" width="30" height="8" rx="2" opacity="0.3"/></svg>`,
  },
  {
    id: "dome-pair",
    name: "Double Dome",
    category: "mosques",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" fill="currentColor"><path d="M30 60C30 38 20 25 30 15S50 10 50 10" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M30 60A25 30 0 0 1 5 60" fill="none" stroke="currentColor" stroke-width="2"/><path d="M70 60A25 30 0 0 1 45 60" fill="none" stroke="currentColor" stroke-width="2"/><path d="M115 60A25 30 0 0 1 90 60" fill="none" stroke="currentColor" stroke-width="2"/><path d="M90 60A25 30 0 0 1 65 60" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="58" width="114" height="6" rx="2" opacity="0.35"/><rect x="0" y="64" width="120" height="12" rx="2" opacity="0.12"/></svg>`,
  },

  // ============================================================
  // --- NEW: CALLIGRAPHY ORNAMENTS ---
  // ============================================================
  {
    id: "ornament-tughra",
    name: "Tughra Ornament",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" fill="currentColor"><path d="M20 60Q30 20 60 15Q90 10 100 30Q105 45 90 55Q75 65 60 55Q50 48 55 38Q58 30 68 32Q75 34 72 42" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.6"/><path d="M60 55Q55 65 45 68" fill="none" stroke="currentColor" stroke-width="2" opacity="0.4"/><line x1="55" y1="15" x2="55" y2="5" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><line x1="65" y1="14" x2="68" y2="4" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><line x1="75" y1="16" x2="80" y2="6" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`,
  },
  {
    id: "ornament-bismillah-art",
    name: "Bismillah Art Frame",
    category: "calligraphy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 60" fill="currentColor"><ellipse cx="75" cy="30" rx="70" ry="25" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="75" cy="30" rx="60" ry="18" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="8" cy="30" r="3" opacity="0.3"/><circle cx="142" cy="30" r="3" opacity="0.3"/><path d="M30 30Q50 15 75 18Q100 15 120 30" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/></svg>`,
  },
  {
    id: "ornament-scrollwork",
    name: "Scrollwork Ornament",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" fill="currentColor"><path d="M10 20Q15 5 30 10Q40 13 35 25Q32 33 20 30Q12 28 15 20" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><path d="M110 20Q105 5 90 10Q80 13 85 25Q88 33 100 30Q108 28 105 20" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="35" y1="20" x2="85" y2="20" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="60" cy="20" r="4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="60" cy="20" r="1.5" opacity="0.25"/></svg>`,
  },

  // ============================================================
  // --- NEW: CORNER ORNAMENTS ---
  // ============================================================
  {
    id: "corner-floral",
    name: "Floral Corner",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="currentColor"><path d="M5 5Q5 40 20 55Q35 70 70 75" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/><path d="M5 5Q15 25 30 35Q45 45 75 50" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="15" cy="15" r="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="35" cy="35" r="3" opacity="0.15"/><circle cx="55" cy="55" r="2" opacity="0.1"/></svg>`,
  },
  {
    id: "corner-arabesque",
    name: "Arabesque Corner",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="currentColor"><path d="M0 80Q0 0 80 0" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.5"/><path d="M10 80Q10 10 80 10" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><path d="M20 75Q20 20 75 20" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><circle cx="5" cy="5" r="3" opacity="0.3"/><path d="M30 50Q35 35 50 30" fill="none" stroke="currentColor" stroke-width="1" opacity="0.25"/></svg>`,
  },

  // ============================================================
  // --- NEW: HANGING ORNAMENTS ---
  // ============================================================
  {
    id: "hanging-fanous",
    name: "Fanous Lantern",
    category: "lanterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100" fill="currentColor"><line x1="30" y1="0" x2="30" y2="15" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><path d="M22 15h16l3 8H19z" opacity="0.5"/><path d="M19 23Q15 45 20 60h20Q45 45 41 23z" fill="currentColor" opacity="0.08" stroke="currentColor" stroke-width="1.5"/><path d="M24 28Q22 42 25 55h10Q33 42 31 28" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/><path d="M20 60h20l-3 8H23z" opacity="0.45"/><line x1="30" y1="68" x2="30" y2="78" stroke="currentColor" stroke-width="1" opacity="0.3"/><circle cx="30" cy="82" r="3" opacity="0.25"/><ellipse cx="30" cy="42" rx="4" ry="8" opacity="0.06"/></svg>`,
  },
  {
    id: "hanging-crescent-ornament",
    name: "Hanging Crescent Ornament",
    category: "ornaments",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 90" fill="currentColor"><line x1="30" y1="0" x2="30" y2="20" stroke="currentColor" stroke-width="1.5" opacity="0.3"/><circle cx="30" cy="24" r="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><line x1="30" y1="29" x2="30" y2="38" stroke="currentColor" stroke-width="1" opacity="0.25"/><path d="M30 38c-12 0-22 10-22 22s10 22 22 22c-8-5-12-13-12-22s4-17 12-22z" opacity="0.5"/><path d="M35 48l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" opacity="0.35"/></svg>`,
  },
  {
    id: "hanging-star-cluster",
    name: "Star Cluster",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100" fill="currentColor"><line x1="20" y1="0" x2="20" y2="25" stroke="currentColor" stroke-width="1" opacity="0.25"/><line x1="45" y1="0" x2="45" y2="15" stroke="currentColor" stroke-width="1" opacity="0.25"/><line x1="65" y1="0" x2="65" y2="35" stroke="currentColor" stroke-width="1" opacity="0.25"/><path d="M20 25l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" opacity="0.45"/><path d="M45 15l3 9h9l-7 6 3 9-8-6-8 6 3-9-7-6h9z" opacity="0.5"/><path d="M65 35l1.5 5h5l-4 3 1.5 5-4-3-4 3 1.5-5-4-3h5z" opacity="0.35"/></svg>`,
  },

  // ============================================================
  // --- NEW: BORDERS & FRAMES ---
  // ============================================================
  {
    id: "border-chain",
    name: "Chain Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 15" fill="currentColor"><ellipse cx="15" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="45" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="75" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="105" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="135" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="165" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><ellipse cx="195" cy="7.5" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/></svg>`,
  },
  {
    id: "border-wave-arabesque",
    name: "Wave Arabesque Border",
    category: "borders",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 20" fill="currentColor"><path d="M0 10Q12.5 0 25 10Q37.5 20 50 10Q62.5 0 75 10Q87.5 20 100 10Q112.5 0 125 10Q137.5 20 150 10Q162.5 0 175 10Q187.5 20 200 10" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><circle cx="25" cy="10" r="2" opacity="0.2"/><circle cx="75" cy="10" r="2" opacity="0.2"/><circle cx="125" cy="10" r="2" opacity="0.2"/><circle cx="175" cy="10" r="2" opacity="0.2"/></svg>`,
  },
  {
    id: "frame-ornate-rectangle",
    name: "Ornate Rectangle Frame",
    category: "frames",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" fill="currentColor"><rect x="5" y="5" width="110" height="80" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="10" width="100" height="70" rx="2" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="5" cy="5" r="3" opacity="0.3"/><circle cx="115" cy="5" r="3" opacity="0.3"/><circle cx="5" cy="85" r="3" opacity="0.3"/><circle cx="115" cy="85" r="3" opacity="0.3"/><path d="M15 5Q10 10 10 15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M105 5Q110 10 110 15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M15 85Q10 80 10 75" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/><path d="M105 85Q110 80 110 75" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/></svg>`,
  },

  // ============================================================
  // --- NEW: NATURE & DESERT ---
  // ============================================================
  {
    id: "palm-tree",
    name: "Palm Tree",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 120" fill="currentColor"><rect x="36" y="45" width="8" height="70" rx="2" opacity="0.4"/><path d="M40 50Q20 35 5 40" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/><path d="M40 50Q25 30 10 25" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/><path d="M40 50Q55 30 70 25" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/><path d="M40 50Q60 35 75 40" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/><path d="M40 50Q30 20 35 5" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/><path d="M40 50Q50 20 45 5" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/></svg>`,
  },
  {
    id: "desert-dunes",
    name: "Desert Dunes",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60" fill="currentColor"><path d="M0 60Q30 25 70 35Q110 45 140 20Q170 5 200 30V60z" fill="currentColor" opacity="0.08"/><path d="M0 60Q30 25 70 35Q110 45 140 20Q170 5 200 30" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/><path d="M0 60Q50 40 100 45Q150 50 200 40" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.2"/></svg>`,
  },
  {
    id: "camel-silhouette",
    name: "Camel Silhouette",
    category: "illustrations",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80" fill="currentColor"><path d="M25 55c0-8 3-15 8-20c2-8 8-15 15-18c3-1 5 0 6 2c1-3 4-5 7-5c5 0 8 4 8 8c4 2 7 6 7 12c2 2 3 5 3 8v15H70v-8l-5-5H45l-5 5v8H25V55z" opacity="0.5"/><path d="M25 72h15v5H25zM70 72h15v5H70z" opacity="0.3"/></svg>`,
  },

  // ============================================================
  // --- NEW: MEDALLIONS & ROSETTES ---
  // ============================================================
  {
    id: "medallion-12point",
    name: "12-Point Medallion",
    category: "stars",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.2"/><path d="M50 5l4 12-4 3-4-3zM50 95l4-12-4-3-4 3zM5 50l12 4 3-4-3-4zM95 50l-12 4-3-4 3-4z" opacity="0.4"/><path d="M18 18l10 8-1 5-5 1zM82 18l-10 8 1 5 5 1zM18 82l10-8-1-5-5-1zM82 82l-10-8 1-5 5-1z" opacity="0.3"/><circle cx="50" cy="50" r="8" opacity="0.08"/></svg>`,
  },
  {
    id: "rosette-geometric",
    name: "Geometric Rosette",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="25" r="15" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="50" cy="75" r="15" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="25" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="75" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.3"/><circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4"/><circle cx="50" cy="50" r="5" opacity="0.15"/></svg>`,
  },
];
