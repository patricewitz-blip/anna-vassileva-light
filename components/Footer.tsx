import Link from 'next/link';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-av-footer-bg text-av-footer-text">
      <div className="max-w-content mx-auto px-4 md:px-6 lg:px-12 xl:px-16 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1 - Social */}
          <div>
            <h3 className="font-serif text-2xl mb-4">Anna Vassileva</h3>
            <p className="font-nav text-xs uppercase tracking-wider mb-3 opacity-60">Social</p>
            <a 
              href="#" 
              className="hover:text-av-accent transition-colors inline-block"
            >
              Instagram @sangsommeil
            </a>
          </div>

          {/* Column 2 - Links */}
          <div>
            <ul className="space-y-3">
              <li><Link href="/my-books" className="hover:text-av-accent transition-colors">My Books</Link></li>
              <li><Link href="/in-the-news" className="hover:text-av-accent transition-colors">In the News</Link></li>
              <li><Link href="/projects" className="hover:text-av-accent transition-colors">Projects & Collaborations</Link></li>
              <li><Link href="/my-thoughts" className="hover:text-av-accent transition-colors">My Thoughts</Link></li>
              <li><Link href="/book-club" className="hover:text-av-accent transition-colors">Book Club</Link></li>
              <li><Link href="/events" className="hover:text-av-accent transition-colors">Events</Link></li>
              <li><Link href="/newsletter" className="hover:text-av-accent transition-colors">Newsletter</Link></li>
              <li><Link href="/about" className="hover:text-av-accent transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-av-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div>
            <p className="font-nav text-xs uppercase tracking-wider mb-3 opacity-60">Emails</p>
            <div className="space-y-2">
              <p>
                <span className="text-sm opacity-60">General:</span>
                <br />
                <a 
                  href="mailto:hello@annavassileva.com" 
                  className="hover:text-av-accent transition-colors"
                >
                  hello@annavassileva.com
                </a>
              </p>
              <p>
                <span className="text-sm opacity-60">Press:</span>
                <br />
                <a 
                  href="mailto:press@annavassileva.com" 
                  className="hover:text-av-accent transition-colors"
                >
                  press@annavassileva.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
          <p className="text-sm opacity-60">© Anna Vassileva, 2025</p>
          <a 
            href="#top" 
            onClick={handleScrollToTop}
            className="font-nav text-xs uppercase tracking-wider hover:text-av-accent transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
