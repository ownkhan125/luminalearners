import { Inter } from "next/font/google";
import "./globals.css";

// Main font, exposed as the --font-main-loaded CSS variable (used by --font-main in styles/theme.css).
// To change the font: change the import and the function name only.
const mainFont = Inter({
  variable: "--font-main-loaded",
  subsets: ["latin"],
});

export const metadata = {
  title: "Lumia Learners",
  description: "[One sentence for search engines.]",
};

// Root layout: only html, body, the font and global styles.
// The navbar and footer live in app/(site)/layout.jsx, so other areas (login, dashboard) stay clean.
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${mainFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
