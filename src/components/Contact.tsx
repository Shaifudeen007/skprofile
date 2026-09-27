import { motion } from 'framer-motion';
import { companyInfo } from '../data/company';

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-background relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-6 rounded-sm">
              Connect
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-12">
              Reach Out To Us
            </h2>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-mono text-foreground/50 tracking-widest uppercase mb-2">Address</h4>
                <p className="text-lg text-foreground whitespace-pre-line">{companyInfo.address}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-mono text-foreground/50 tracking-widest uppercase mb-2">Phone</h4>
                {companyInfo.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone}`} className="text-lg text-foreground hover:text-primary transition-colors block">
                    {phone}
                  </a>
                ))}
              </div>
              
              <div>
                <h4 className="text-sm font-mono text-foreground/50 tracking-widest uppercase mb-2">Email</h4>
                <a href={`mailto:${companyInfo.email}`} className="text-lg text-foreground hover:text-primary transition-colors block">
                  {companyInfo.email}
                </a>
              </div>
              
              <div>
                <h4 className="text-sm font-mono text-foreground/50 tracking-widest uppercase mb-2">Business Hours</h4>
                <p className="text-lg text-foreground">{companyInfo.hours}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border p-8 md:p-12 rounded-xl shadow-sm"
          >
            <h3 className="text-2xl font-serif font-medium text-foreground mb-8">Send an Enquiry</h3>
            
            <form 
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name') as string;
                const phone = formData.get('phone') as string;
                const email = formData.get('email') as string;
                const interest = formData.get('interest') as string;
                const message = formData.get('message') as string;
                
                const whatsappNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
                const whatsappMessage = `*New Enquiry from Website*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Interest:* ${interest}\n*Message:* ${message}`;
                const encodedMessage = encodeURIComponent(whatsappMessage);
                
                window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
              }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground/80">Phone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:border-primary transition-colors"
                    placeholder="+1 234 567 8900"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="interest" className="text-sm font-medium text-foreground/80">Area of Interest</label>
                <select 
                  id="interest"
                  name="interest"
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                >
                  <option value="">Select a Brand...</option>
                  <option value="SK Korean Luxury Unisex Salon">SK Korean Luxury Unisex Salon</option>
                  <option value="SK International Institute">SK International Institute</option>
                  <option value="SK Korean Aesthetic Technologies">SK Korean Aesthetic Technologies</option>
                  <option value="General / Corporate">General / Corporate</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full px-8 py-4 bg-primary text-black font-semibold rounded-md hover:bg-[#E6B830] transition-colors mt-4"
              >
                Send Enquiry
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
