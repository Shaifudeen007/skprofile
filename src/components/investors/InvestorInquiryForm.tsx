import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, MessageCircle, Shield } from 'lucide-react';
import { investorContactInfo } from '../../data/investors';
import { companyInfo } from '../../data/company';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  country: string;
  interest: string;
  investmentRange: string;
  message: string;
  websiteHoney: string; // honeypot spam trap
}

const initialFormState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  country: 'India',
  interest: '',
  investmentRange: '',
  message: '',
  websiteHoney: '',
};

const investmentInterests = [
  'Group Investment',
  'Academy Franchise',
  'Medical Equipment Business',
  'Korean Clinics',
  'Other',
];

const investmentRanges = [
  'Below ₹25 lakh',
  '₹25–50 lakh',
  '₹50 lakh–₹1 crore',
  '₹1–2 crore',
  '₹2 crore and above',
];

export function InvestorInquiryForm() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const mountTimeRef = useRef<number>(0);
  const lastSubmitRef = useRef<number>(0);

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.country.trim()) {
      nextErrors.country = 'Please enter your country.';
    }
    if (!form.interest) {
      nextErrors.interest = 'Please select an investment interest.';
    }
    if (!form.investmentRange) {
      nextErrors.investmentRange = 'Please select a proposed investment range.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildWhatsAppLink = () => {
    const whatsappNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
    const whatsappMessage =
      `*New Investor Inquiry — ${investorContactInfo.company}*\n\n` +
      `*Full Name:* ${form.fullName.trim()}\n` +
      `*Email:* ${form.email.trim()}\n` +
      `*Phone:* ${form.phone.trim()}\n` +
      `*Company / Organization:* ${form.organization.trim() || 'N/A'}\n` +
      `*Country:* ${form.country.trim()}\n` +
      `*Investment Interest:* ${form.interest}\n` +
      `*Proposed Investment Range:* ${form.investmentRange}\n\n` +
      `*Message:*\n${form.message.trim()}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Spam prevention: honeypot check
    if (form.websiteHoney.trim() !== '') {
      setStatus('error');
      setStatusMessage('Submission blocked by spam protection.');
      return;
    }

    // Spam prevention: minimum 3 seconds on page & 15-second submit cooldown
    const now = Date.now();
    if (now - mountTimeRef.current < 3000) {
      setStatus('error');
      setStatusMessage('Please wait a moment before submitting the form.');
      return;
    }
    if (now - lastSubmitRef.current < 15000) {
      setStatus('error');
      setStatusMessage('Please wait 15 seconds before submitting another inquiry.');
      return;
    }

    if (!validate()) {
      setStatus('error');
      setStatusMessage('Please review the highlighted fields and try again.');
      return;
    }

    lastSubmitRef.current = now;
    const url = buildWhatsAppLink();
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');

    setStatus('submitted');
    setStatusMessage(
      'Redirecting you to WhatsApp with your investor inquiry details. If WhatsApp did not open automatically, click the button below.'
    );
  };

  return (
    <section
      id="investor-inquiry"
      className="py-24 lg:py-32 bg-card/50 border-t border-border relative"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono font-medium tracking-widest uppercase mb-5 rounded-sm">
            Investor Inquiry
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight mb-4">
            Let&apos;s Discuss an Investment Opportunity
          </h2>
          <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
            Interested in becoming part of the Beautyverse growth journey? Share your details and
            our team will contact you to discuss the opportunity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl bg-background border border-border p-7 sm:p-10 md:p-12 shadow-2xl"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Honeypot field for spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="websiteHoney">Leave this empty</label>
              <input
                type="text"
                id="websiteHoney"
                name="websiteHoney"
                tabIndex={-1}
                autoComplete="off"
                value={form.websiteHoney}
                onChange={handleChange}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Full Name <span className="text-primary">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                />
                {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Phone Number <span className="text-primary">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                />
                {errors.phone && <p className="text-xs text-red-400 mt-1.5">{errors.phone}</p>}
              </div>

              <div>
                <label
                  htmlFor="organization"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Company / Organization <span className="text-foreground/45">(optional)</span>
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  value={form.organization}
                  onChange={handleChange}
                  placeholder="Firm or family office"
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                />
              </div>

              <div>
                <label
                  htmlFor="country"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Country <span className="text-primary">*</span>
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  required
                  value={form.country}
                  onChange={handleChange}
                  placeholder="India"
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                />
                {errors.country && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.country}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="interest"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Investment Interest <span className="text-primary">*</span>
                </label>
                <select
                  id="interest"
                  name="interest"
                  required
                  value={form.interest}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                >
                  <option value="">Select investment vertical...</option>
                  {investmentInterests.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.interest && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.interest}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="investmentRange"
                  className="block text-sm font-medium text-foreground/85 mb-2"
                >
                  Proposed Investment Range <span className="text-primary">*</span>
                </label>
                <select
                  id="investmentRange"
                  name="investmentRange"
                  required
                  value={form.investmentRange}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors text-foreground"
                >
                  <option value="">Select investment range...</option>
                  {investmentRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
                {errors.investmentRange && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.investmentRange}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground/85 mb-2"
              >
                Message / Additional Information <span className="text-primary">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share your investment focus, preferred structure (Group vs. Business-Specific), or questions for our team..."
                className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:border-primary transition-colors resize-none text-foreground"
              />
              {errors.message && <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>}
            </div>

            {/* Status Feedback */}
            {status === 'submitted' && (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-3">
                <div className="flex items-start gap-3 text-sm text-emerald-300">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
                {whatsappUrl && (
                  <div className="pl-8">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#25D366] text-white font-semibold text-sm hover:brightness-110 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue to WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            {status === 'error' && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-300">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="inline-flex items-center gap-2 text-xs text-foreground/55">
                <Shield className="w-4 h-4 text-primary shrink-0" />
                <span>Confidentiality respected. Protected against automated spam.</span>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary text-black font-semibold rounded-md hover:brightness-110 transition-all disabled:opacity-60"
              >
                <span>
                  {status === 'submitting' ? 'Submitting...' : 'Submit Investor Inquiry'}
                </span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
