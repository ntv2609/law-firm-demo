import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="bg-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
            Clarity in Complexity. Confidence in Every Step.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Uncompromising legal expertise tailored to protect your interests and secure your future.
          </p>
          
          <div className="pt-4">
            <Link
              href="#contact"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded hover:bg-opacity-90 transition-all font-semibold"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
