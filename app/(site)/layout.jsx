import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Public site layout: navbar and footer around every page inside app/(site)/.
// The "(site)" folder name is not part of the URL.
export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
