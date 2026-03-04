import { useEffect, useState, useCallback } from "react";
import WebFont from "webfontloader";

const coreFonts = [
  "Roboto:300,400,500,700",
  "Inter:300,400,500,700",
  "Poppins:300,400,500,700",
  "Open Sans:300,400,600,700",
  "Montserrat:300,400,500,700",
  "Lato:300,400,700",
  "Playfair Display:400,500,700",
  "Nunito:300,400,600,700",
  "Amiri:400,700",
  "Scheherazade New:400,700",
  "Noto Sans Bengali:400,700",
];

const extendedFonts = [
  "Raleway:300,400,500,700",
  "Merriweather:300,400,700",
  "Oswald:300,400,500,600",
  "Source Sans Pro:300,400,600,700",
  "Ubuntu:300,400,500,700",
  "Noto Sans:300,400,500,700",
  "Work Sans:300,400,500,700",
  "Bebas Neue",
  "Arimo:300,400,500,700",
  "PT Sans:300,400,700",
  "PT Serif:300,400,700",
  "Titillium Web:300,400,600,700",
  "Fira Sans:300,400,500,700",
  "Karla:300,400,600,700",
  "Josefin Sans:300,400,500,700",
  "Cairo:300,400,600,700",
  "Rubik:300,400,500,700",
  "Mulish:300,400,500,700",
  "IBM Plex Sans:300,400,500,700",
  "Quicksand:300,400,500,700",
  "Cabin:300,400,500,700",
  "Heebo:300,400,500,700",
  "Exo 2:300,400,500,700",
  "Manrope:300,400,500,700",
  "Jost:300,400,500,700",
  "Anton",
  "Asap:300,400,600,700",
  "Baloo 2:300,400,500,700",
  "Barlow:300,400,500,700",
  "Cantarell:300,400,700",
  "Chivo:300,400,500,700",
  "Dosis:300,400,500,700",
  "Crimson Text:300,400,600,700",
  "Amatic SC:300,400,700",
  "ABeeZee",
  "Raleway Dots",
  "Pacifico",
  "Orbitron:300,400,500,700",
  "Varela Round",
  "Acme",
  "Teko:300,400,500,700",
  // Serif & Display
  "Libre Baskerville:400,700",
  "Cormorant Garamond:300,400,500,700",
  "EB Garamond:400,500,700",
  "Spectral:300,400,500,700",
  "Bitter:300,400,500,700",
  "Vollkorn:400,500,700",
  "DM Serif Display",
  "Abril Fatface",
  "Cinzel:400,500,700",
  "Cinzel Decorative:400,700",
  "Cormorant:300,400,500,700",
  "Philosopher:400,700",
  "Cardo:400,700",
  "Gentium Book Plus:400,700",
  "Noto Serif:400,700",
  "Lora:400,500,700",
  // Sans-Serif
  "DM Sans:300,400,500,700",
  "Outfit:300,400,500,700",
  "Sora:300,400,500,700",
  "Space Grotesk:300,400,500,700",
  "Plus Jakarta Sans:300,400,500,700",
  "Lexend:300,400,500,700",
  "Urbanist:300,400,500,700",
  "Figtree:300,400,500,700",
  "Nunito Sans:300,400,500,700",
  "Albert Sans:300,400,500,700",
  "Overpass:300,400,500,700",
  "Signika:300,400,500,700",
  "Sarabun:300,400,500,700",
  "Noto Sans Arabic:400,500,700",
  // Handwriting & Script
  "Dancing Script:400,500,700",
  "Great Vibes",
  "Satisfy",
  "Sacramento",
  "Allura",
  "Alex Brush",
  "Tangerine:400,700",
  "Kaushan Script",
  "Lobster",
  "Lobster Two:400,700",
  "Courgette",
  "Cookie",
  "Caveat:400,500,700",
  "Permanent Marker",
  "Architects Daughter",
  "Shadows Into Light",
  "Indie Flower",
  "Kalam:300,400,700",
  "Patrick Hand",
  // Decorative & Display
  "Righteous",
  "Fredoka:300,400,500,700",
  "Comfortaa:300,400,500,700",
  "Bungee",
  "Monoton",
  "Press Start 2P",
  "Silkscreen:400,700",
  "Audiowide",
  "Rajdhani:300,400,500,700",
  "Saira:300,400,500,700",
  "Chakra Petch:300,400,500,700",
  "Kanit:300,400,500,700",
  "Prompt:300,400,500,700",
  "Libre Franklin:300,400,500,700",
  "Archivo:300,400,500,700",
  "Archivo Black",
  "Black Ops One",
  "Alfa Slab One",
  "Passion One:400,700",
  "Secular One",
  "Francois One",
  // Elegant & Luxury
  "Bodoni Moda:400,500,700",
  "Tenor Sans",
  "Forum",
  "Poiret One",
  "Julius Sans One",
  "Marcellus",
  "Italiana",
  "Cormorant Upright:300,400,500,700",
  "Sorts Mill Goudy",
  "Yeseva One",
];

export const allFontFamilies = [
  // Core
  "Roboto", "Inter", "Poppins", "Open Sans", "Montserrat", "Lato",
  "Playfair Display", "Nunito", "Amiri", "Scheherazade New", "Noto Sans Bengali",
  // Extended – Sans & Serif
  "Raleway", "Merriweather", "Oswald",
  "Source Sans Pro", "Ubuntu", "Noto Sans", "Work Sans", "Bebas Neue",
  "Arimo", "PT Sans", "PT Serif", "Titillium Web", "Fira Sans", "Karla",
  "Josefin Sans", "Cairo", "Rubik", "Mulish", "IBM Plex Sans", "Quicksand",
  "Cabin", "Heebo", "Exo 2", "Manrope", "Jost", "Anton", "Asap", "Baloo 2",
  "Barlow", "Cantarell", "Chivo", "Dosis", "Crimson Text", "Amatic SC",
  "ABeeZee", "Raleway Dots", "Pacifico", "Orbitron", "Varela Round", "Acme",
  "Teko",
  // Serif & Display
  "Libre Baskerville", "Cormorant Garamond", "EB Garamond", "Spectral",
  "Bitter", "Vollkorn", "DM Serif Display", "Abril Fatface", "Cinzel",
  "Cinzel Decorative", "Cormorant", "Philosopher", "Cardo", "Gentium Book Plus",
  "Noto Serif", "Lora",
  // Sans-Serif
  "DM Sans", "Outfit", "Sora", "Space Grotesk", "Plus Jakarta Sans", "Lexend",
  "Urbanist", "Figtree", "Nunito Sans", "Albert Sans", "Overpass", "Signika",
  "Sarabun", "Noto Sans Arabic",
  // Handwriting & Script
  "Dancing Script", "Great Vibes", "Satisfy", "Sacramento", "Allura",
  "Alex Brush", "Tangerine", "Kaushan Script", "Lobster", "Lobster Two",
  "Courgette", "Cookie", "Caveat", "Permanent Marker", "Architects Daughter",
  "Shadows Into Light", "Indie Flower", "Kalam", "Patrick Hand",
  // Decorative & Display
  "Righteous", "Fredoka", "Comfortaa", "Bungee", "Monoton", "Press Start 2P",
  "Silkscreen", "Audiowide", "Rajdhani", "Saira", "Chakra Petch", "Kanit",
  "Prompt", "Libre Franklin", "Archivo", "Archivo Black", "Black Ops One",
  "Alfa Slab One", "Passion One", "Secular One", "Francois One",
  // Elegant & Luxury
  "Bodoni Moda", "Tenor Sans", "Forum", "Poiret One", "Julius Sans One",
  "Marcellus", "Italiana", "Cormorant Upright", "Sorts Mill Goudy", "Yeseva One",
];

export function useFontLoader() {
  const [extendedLoaded, setExtendedLoaded] = useState(false);

  // Load core fonts on mount
  useEffect(() => {
    WebFont.load({
      google: { families: coreFonts },
    });
  }, []);

  // Load extended fonts on demand
  const loadExtendedFonts = useCallback(() => {
    if (extendedLoaded) return;
    WebFont.load({
      google: { families: extendedFonts },
      active: () => setExtendedLoaded(true),
    });
  }, [extendedLoaded]);

  return { loadExtendedFonts, extendedLoaded };
}
