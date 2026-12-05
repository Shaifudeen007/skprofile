import { companyInfo, brands } from '../data/company';


interface FooterProps {
  onNavigate?: (path: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Description */}
          <div className="lg:col-span-4 pr-8">
            <a href="#home" className="text-2xl font-bold font-sans tracking-wide text-foreground mb-6 inline-flex items-center gap-0">
              {(() => {
                const name = companyInfo.shortName.toUpperCase();
                if (name.startsWith('SK ')) {
                  return (
                    <>
                      <img 
                        src="/SK LOGO.png" 
                        alt="SK" 
                        className="h-32 w-auto object-contain" 
                      />
                      <span className="-ml-2">{name.substring(3)} Pvt. Ltd.</span>
                    </>
                  );
                }
                return name;
              })()}
            </a>
            <p className="text-foreground/70 text-sm leading-relaxed mb-8">
              {companyInfo.description}
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-foreground mb-6">Navigation</h4>
            <ul className="space-y-4">
              {[
                { label: 'Home', path: '/', hash: '#home' },
                { label: 'About', path: '/', hash: '#about' },
                { label: 'Our Brands', path: '/', hash: '#brands' },
                { label: 'Services', path: '/', hash: '#services' },
                { label: 'Investors', path: '/investors' },
                { label: 'Contact', path: '/', hash: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.path === '/investors' ? '/investors' : item.hash}
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate(item.path, item.hash);
                    }}
                    className="text-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Brands */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-foreground mb-6">Our Brands</h4>
            <ul className="space-y-4">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <a href={brand.href} className="text-foreground/70 hover:text-primary transition-colors text-sm group flex items-center">
                    <span className="w-0 h-px bg-primary mr-0 group-hover:w-4 group-hover:mr-3 transition-all"></span>
                    {brand.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-foreground mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-foreground/70 text-sm whitespace-pre-line mb-4">
                {companyInfo.address}
              </li>
              {companyInfo.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone}`} className="text-foreground/70 hover:text-primary transition-colors text-sm">
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${companyInfo.email}`} className="text-foreground/70 hover:text-primary transition-colors text-sm">
                  {companyInfo.email}
                </a>
              </li>
              <li className="text-foreground/70 text-sm pt-2">
                Monday - Saturday: 9:00 AM - 6:00 PM
              </li>
            </ul>
          </div>
          
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 text-center md:text-left">
          <p className="text-foreground/50 text-sm leading-relaxed">
            © {new Date().getFullYear()} {companyInfo.name}. <span className="block sm:inline">All Rights Reserved.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors text-sm">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
