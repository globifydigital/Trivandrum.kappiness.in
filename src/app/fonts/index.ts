import localFont from "next/font/local";

/**
 * Fonts are kept in this repo rather than loaded with next/font/google, which
 * downloads them during the build and fails when Google changes its URLs.
 *
 * Each family has a Latin file and a Latin Extended file (which includes the
 * rupee sign). As on Google Fonts, browsers only download the extended file
 * when a page uses one of its characters. globals.css joins the two.
 * (Next.js requires literal values here, so the range is repeated.)
 */
const fraunces = localFont({
  src: [
    { path: "./fraunces-latin.woff2", weight: "300 600", style: "normal" },
    { path: "./fraunces-latin-italic.woff2", weight: "300 600", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const frauncesExtended = localFont({
  src: [
    { path: "./fraunces-latin-ext.woff2", weight: "300 600", style: "normal" },
    { path: "./fraunces-latin-ext-italic.woff2", weight: "300 600", style: "italic" },
  ],
  variable: "--font-fraunces-extended",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const inter = localFont({
  src: "./inter-latin.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: "Arial",
});

const interExtended = localFont({
  src: "./inter-latin-ext.woff2",
  weight: "400 700",
  variable: "--font-inter-extended",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

export const fontVariables = [
  fraunces.variable,
  frauncesExtended.variable,
  inter.variable,
  interExtended.variable,
].join(" ");
