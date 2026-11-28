import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, FileText, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import SchemeCards from '@/components/SchemeCards';
import CreditDashboardPreview from '@/components/CreditDashboardPreview';

const Index = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const features = [
    { icon: FileText, titleKey: 'home.feat1.title', descKey: 'home.feat1.desc' },
    { icon: Zap, titleKey: 'home.feat2.title', descKey: 'home.feat2.desc' },
    { icon: Shield, titleKey: 'home.feat3.title', descKey: 'home.feat3.desc' },
    { icon: Lock, titleKey: 'home.feat4.title', descKey: 'home.feat4.desc' },
  ];

  const taglineParts = ['REAL INCOME', 'REAL TRUST', 'REAL CREDIT'];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="container mx-auto px-4 pt-20 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold gradient-text leading-tight max-w-3xl mx-auto"
        >
          {t('home.hero')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {t('home.sub')}
        </motion.p>

        {/* Bold tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 overflow-hidden"
        >
          <div
            className="flex items-center justify-center gap-3 sm:gap-5 whitespace-nowrap"
            style={{ animation: 'marquee 14s linear infinite' }}
          >
            {taglineParts.map((part, i) => (
              <span key={part} className="flex items-center gap-3 sm:gap-5">
                <span className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wider gradient-text">
                  {part}
                </span>
                {i < taglineParts.length - 1 && (
                  <span className="text-primary text-2xl font-bold">·</span>
                )}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <button onClick={() => navigate('/login')} className="gradient-btn text-base px-8 py-3.5">
            {t('home.apply')}
          </button>
          <button
            onClick={() => navigate('/login')}
            className="glass-card-hover px-8 py-3.5 font-semibold text-foreground"
          >
            {t('home.login')}
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="glass-card-hover px-8 py-3.5 font-semibold text-primary"
          >
            {t('nav.signup')}
          </button>
        </motion.div>
      </section>

      {/* Schemes */}
      <SchemeCards />

      {/* Features */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center text-foreground mb-14">{t('home.features')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.titleKey}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="glass-card-hover p-8 md:p-10 text-center"
            >
              <div className="w-14 h-14 rounded-2xl gradient-btn flex items-center justify-center mx-auto mb-5">
                <f.icon size={24} />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{t(f.titleKey)}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{t(f.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Credit Dashboard Preview */}
      <CreditDashboardPreview />
    </div>
  );
};

export default Index;
