'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'My Books', path: '/my-books' },
  { name: 'In the News', path: '/in-the-news' },
  { name: 'Projects & Collaborations', path: '/projects' },
  { name: 'My Thoughts', path: '/my-thoughts' },
  { name: 'Book Club', path: '/book-club' },
  { name: 'Events', path: '/events' },
  { name: 'Newsletter', path: '/newsletter' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-av-bg border-b border-av-border">
        <div className="max-w-content mx-auto px-4 md:px-6 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link 
              href="/" 
              className="font-serif text-lg md:text-xl font-semibold hover:text-av-accent transition-colors"
            >
              Anna Vassileva — Culture & Words
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`font-nav text-xs uppercase tracking-wider animated-underline ${
                    pathname === item.path ? 'active text-av-accent' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 hover:opacity-70 transition-opacity"
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-av-text transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-av-text transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-av-text transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-av-bg z-40 lg:hidden transition-all duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
        }`}
        style={{ top: '80px' }}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-6 px-8">
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              href={item.path}
              className={`font-nav text-xl uppercase tracking-wider animated-underline opacity-0 ${
                mobileMenuOpen ? 'animate-fade-in-up' : ''
              } ${pathname === item.path ? 'active text-av-accent' : ''}`}
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
