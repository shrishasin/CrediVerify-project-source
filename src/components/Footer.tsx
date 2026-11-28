import { useLanguage } from '@/contexts/LanguageContext';
import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');

  const productLinks = ['AI Scoring', 'Income Verification', 'Risk Analytics', 'Fraud Detection', 'API Access'];
  const companyLinks = ['About Us', 'Mission', 'Compliance', 'Security', 'Contact'];

  return (
    <footer className="border-t border-border bg-[hsl(var(--glass)/0.5)] backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-btn flex items-center justify-center p-0">
                <ShieldCheck size={16} />
              </div>
              <span className="font-bold text-lg text-foreground">CrediVerify</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{t('footer.desc')}</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t('footer.product')}</h4>
            <ul className="space-y-2">
              {productLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2">
              {companyLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-foreground mb-2">{t('footer.newsletter')}</h4>
            <p className="text-sm text-muted-foreground mb-4">{t('footer.newsletter.desc')}</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button className="gradient-btn py-2 px-4 text-sm">{t('footer.subscribe')}</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© 2024 CrediVerify AI</span>
          <div className="flex flex-wrap items-center gap-3">
            <span>SOC 2 Type II Certified</span>
            <span>•</span>
            <span>AES-256 Encrypted</span>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
