import Button from "@/components/ui/Button";

// Hero: headline, intro and two call-to-action buttons. Placeholder text until the landing page step.
export default function HeroSection() {
  return (
    <section id="hero" className="mx-auto w-full max-w-6xl px-4 py-20 md:py-28">
      {/* Headline and intro */}
      <div className="max-w-3xl">
        <h1>Lumina Learners</h1>
        <p className="text-lead text-muted mt-6">One sentence that explains what the website offers.</p>
      </div>

      {/* Call-to-action buttons: stacked on mobile, side by side from tablet up */}
      <div className="mt-10 flex flex-col gap-4 md:flex-row">
        <Button href="#features">Get started</Button>
        <Button href="#features" variant="secondary">
          Learn more
        </Button>
      </div>
    </section>
  );
}
