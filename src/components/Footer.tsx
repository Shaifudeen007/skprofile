import { companyInfo, brands } from '../data/company';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export function Footer() {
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
            <div className="flex space-x-4">
              {Object.entries(companyInfo.socials).map(([platform, link]) => {
                const getIcon = () => {
                  switch (platform) {
                    case 'instagram': return <InstagramIcon />;
                    case 'linkedin': return <LinkedinIcon />;
                    case 'facebook': return <FacebookIcon />;
                    default: return platform.charAt(0);
                  }
                };
                
                return (
                  <a 
                    key={platform} 
                    href={link}
                    aria-label={platform}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-black hover:border-primary transition-colors text-sm"
                  >
                    {getIcon()}
                  </a>
                );
              })}
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-foreground mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Our Brands', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-foreground/70 hover:text-primary transition-colors text-sm">
                    {item}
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
