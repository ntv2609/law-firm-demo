const services = [
  {
    title: 'Corporate Law',
    description: 'Comprehensive legal strategies for modern enterprises. From corporate governance to complex mergers, we provide the strategic foresight your business demands.',
    icon: '⚖️',
  },
  {
    title: 'Civil Litigation',
    description: 'Unwavering advocacy in and out of the courtroom. We resolve complex disputes with precision, rigorously protecting your rights and assets at every turn.',
    icon: '📋',
  },
  {
    title: 'Real Estate',
    description: 'Securing your investments with absolute diligence. We navigate the intricacies of property acquisitions, development, and zoning with unparalleled clarity.',
    icon: '🏢',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Our Expertise
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded border border-border hover:border-accent transition-colors"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
