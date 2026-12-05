import ComingSoonSection from "@/components/sections/ComingSoonSection";

// Home page: only the coming soon screen until the real website is built.
// HeroSection and FeaturesSection are kept in components/sections/ for later.
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <ComingSoonSection />
    </main>
  );
}
