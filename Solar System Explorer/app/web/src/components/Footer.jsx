import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Github, Twitter, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-[hsl(var(--space-dark))] border-t border-[hsl(var(--border))] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="w-5 h-5 text-[hsl(var(--cosmic-blue))]" />
              <span className="font-space font-bold text-[hsl(var(--foreground))]">Solar System Explorer</span>
            </div>
            <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-prose">
              An educational journey through our solar system, exploring the wonders of space and the planets that orbit our sun.
            </p>
          </div>

          <div>
            <span className="font-semibold text-[hsl(var(--foreground))] mb-4 block">Quick Links</span>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200">
                Home
              </Link>
              <Link to="/#planets" className="block text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200">
                Explore Planets
              </Link>
              <Link to="/#about" className="block text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200">
                About
              </Link>
            </div>
          </div>

          <div>
            <span className="font-semibold text-[hsl(var(--foreground))] mb-4 block">Connect</span>
            <div className="flex gap-4">
              <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200" aria-label="Github">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            © 2026 Solar System Explorer. Educational content for space enthusiasts.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;