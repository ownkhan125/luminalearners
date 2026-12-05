import Footer from "@/components/layout/Footer";

// Public site layout: wraps every page inside app/(site)/. The "(site)" folder name is not part of the URL.
// The Navbar is hidden while the site shows the coming soon screen.
// To bring it back: import Navbar from "@/components/layout/Navbar" and render it above {children}.
export default function SiteLayout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
