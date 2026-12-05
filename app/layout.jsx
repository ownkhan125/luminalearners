import { Asimovian, Space_Grotesk, Source_Sans_3 } from "next/font/google";
import "./globals.css";

// Display font (headings, logo), exposed as --font-display-loaded (used by --font-display in styles/theme.css).
const displayFont = Space_Grotesk({
  variable: "--font-display-loaded",
  subsets: ["latin"],
});

// Main font (body text, buttons, links), exposed as --font-main-loaded (used by --font-main in styles/theme.css).
// To change a font: change the import and the function name only.
const mainFont = Source_Sans_3({
  variable: "--font-main-loaded",
  subsets: ["latin"],
});

// Accent font (rare third font for a few special words only), exposed as --font-accent-loaded
// (used by --font-accent in styles/theme.css). Not preloaded because most pages do not use it.
const accentFont = Asimovian({
  variable: "--font-accent-loaded",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

export const metadata = {
  title: "Lumina Learners",
  description: "[One sentence for search engines.]",
};

// Root layout: only html, body, the fonts and global styles.
// The navbar and footer live in app/(site)/layout.jsx, so other areas (login, dashboard) stay clean.
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${mainFont.variable} ${accentFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
