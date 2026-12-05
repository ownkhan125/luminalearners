import Card from "@/components/ui/Card";

// Features: heading, intro and 3 cards. Static text is written right here, where it shows.
export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-4 py-20 md:py-28">
      {/* Heading and intro */}
      <div className="max-w-2xl">
        <h2>Why people choose us</h2>
        <p className="text-lead text-muted mt-4">One line that explains the section.</p>
      </div>

      {/* Cards: 1 column on mobile, 3 from tablet up */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Card>
          <h3>Fast setup</h3>
          <p className="text-muted mt-2">Short benefit text.</p>
        </Card>
        <Card>
          <h3>Real support</h3>
          <p className="text-muted mt-2">Short benefit text.</p>
        </Card>
        <Card>
          <h3>Fair price</h3>
          <p className="text-muted mt-2">Short benefit text.</p>
        </Card>
      </div>
    </section>
  );
}
