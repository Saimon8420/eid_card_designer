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
];

export const allFontFamilies = [
  "Roboto", "Inter", "Poppins", "Open Sans", "Montserrat", "Lato",
  "Playfair Display", "Nunito", "Amiri", "Scheherazade New", "Noto Sans Bengali",
  "Raleway", "Merriweather", "Oswald",
  "Source Sans Pro", "Ubuntu", "Noto Sans", "Work Sans", "Bebas Neue",
  "Arimo", "PT Sans", "PT Serif", "Titillium Web", "Fira Sans", "Karla",
  "Josefin Sans", "Cairo", "Rubik", "Mulish", "IBM Plex Sans", "Quicksand",
  "Cabin", "Heebo", "Exo 2", "Manrope", "Jost", "Anton", "Asap", "Baloo 2",
  "Barlow", "Cantarell", "Chivo", "Dosis", "Crimson Text", "Amatic SC",
  "ABeeZee", "Raleway Dots", "Pacifico", "Orbitron", "Varela Round", "Acme",
  "Teko",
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
