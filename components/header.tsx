import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="#" className="text-xl font-serif font-bold text-primary">
              VANGUARD LEGAL
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="#home" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="#services" className="text-foreground hover:text-accent transition-colors">
              Services
            </Link>
            <Link href="#about" className="text-foreground hover:text-accent transition-colors">
              About Us
            </Link>
            <Link href="#contact" className="text-foreground hover:text-accent transition-colors">
              Contact
            </Link>
          </nav>

          <button className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
