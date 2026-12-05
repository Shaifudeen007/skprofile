import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { companyInfo } from '../data/company';

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (path: string, hash?: string) => void;
}

export function Navbar({ currentPath = '/', onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') !== 'light';
    }
    return true;
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Initialize theme
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      localStorage.setItem('theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home', path: '/' },
    { name: 'About', href: '#about', path: '/' },
    { name: 'Our Brands', href: '#brands', path: '/' },
    { name: 'Services', href: '#services', path: '/' },
    { name: 'Investors', href: '/investors', path: '/investors' },
    { name: 'Contact', href: '#contact', path: '/' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { href: string; path: string }
  ) => {
    if (!onNavigate) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (link.path === '/investors') {
      onNavigate('/investors');
    } else {
      onNavigate('/', link.href);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-md border-b border-border py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('/', '#home');
            }
          }}
          className="text-base sm:text-lg md:text-xl font-bold font-sans tracking-wide text-foreground flex items-center gap-0 whitespace-nowrap"
        >
          {(() => {
            const name = companyInfo.shortName.toUpperCase();
            if (name.startsWith('SK ')) {
              return (
                <>
                  <img 
                    src="/SK LOGO.png" 
                    alt="SK" 
                    className="h-16 md:h-24 w-auto object-contain -my-4 md:-my-8 shrink-0" 
                  />
                  <span className="-ml-1 truncate">{name.substring(3)} Pvt. Ltd.</span>
                </>
              );
            }
            return name;
          })()}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = link.path === '/investors' && currentPath === '/investors';
            return (
              <a
                key={link.name}
                href={link.path === '/investors' ? '/investors' : link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-foreground/90 dark:text-white hover:text-primary'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme} 
            className="text-foreground/80 hover:text-primary transition-colors p-2 rounded-full border border-transparent hover:border-border"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <a 
            href={currentPath === '/investors' ? '#investor-inquiry' : '#contact'}
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              if (currentPath === '/investors') {
                onNavigate('/investors', '#investor-inquiry');
              } else {
                onNavigate('/', '#contact');
              }
            }}
            className="px-6 py-2.5 bg-primary text-black font-semibold text-sm rounded-md hover:brightness-110 transition-all"
          >
            {currentPath === '/investors' ? 'Invest With Us' : 'Enquire Now'}
          </a>
        </nav>

        <div className="md:hidden flex items-center space-x-4">
          <button 
            onClick={toggleTheme} 
            className="text-foreground p-1"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {/* Mobile Toggle */}
          <button 
            className="text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
          <nav className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => {
              const isActive = link.path === '/investors' && currentPath === '/investors';
              return (
                <a
                  key={link.name}
                  href={link.path === '/investors' ? '/investors' : link.href}
                  className={`text-lg font-medium transition-colors ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-foreground/90 dark:text-white hover:text-primary'
                  }`}
                  onClick={(e) => handleLinkClick(e, link)}
                >
                  {link.name}
                </a>
              );
            })}
            <a 
              href={currentPath === '/investors' ? '#investor-inquiry' : '#contact'}
              className="px-6 py-3 bg-primary text-black font-semibold text-center rounded-md hover:brightness-110 transition-all mt-4"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  if (currentPath === '/investors') {
                    onNavigate('/investors', '#investor-inquiry');
                  } else {
                    onNavigate('/', '#contact');
                  }
                } else {
                  setMobileMenuOpen(false);
                }
              }}
            >
              {currentPath === '/investors' ? 'Invest With Us' : 'Enquire Now'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
