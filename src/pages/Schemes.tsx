import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowLeft } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface SchemeInfo {
  id: string;
  nameKey: string;
  descKey: string;
  detailKey: string;
}

const allSchemes: SchemeInfo[] = [
  { id: 'pmmy', nameKey: 'scheme.pmmy.name', descKey: 'scheme.pmmy.desc', detailKey: 'scheme.pmmy.detail' },
  { id: 'pmjdy', nameKey: 'scheme.pmjdy.name', descKey: 'scheme.pmjdy.desc', detailKey: 'scheme.pmjdy.detail' },
  { id: 'mudra', nameKey: 'scheme.mudra.name', descKey: 'scheme.mudra.desc', detailKey: 'scheme.mudra.detail' },
  { id: 'standup', nameKey: 'scheme.standup.name', descKey: 'scheme.standup.desc', detailKey: 'scheme.standup.detail' },
  { id: 'pmegp', nameKey: 'scheme.pmegp.name', descKey: 'scheme.pmegp.desc', detailKey: 'scheme.pmegp.detail' },
  { id: 'daysrlm', nameKey: 'scheme.daysrlm.name', descKey: 'scheme.daysrlm.desc', detailKey: 'scheme.daysrlm.detail' },
  { id: 'pmay', nameKey: 'scheme.pmay.name', descKey: 'scheme.pmay.desc', detailKey: 'scheme.pmay.detail' },
  { id: 'kcc', nameKey: 'scheme.kcc.name', descKey: 'scheme.kcc.desc', detailKey: 'scheme.kcc.detail' },
  { id: 'edu_nbcfdc', nameKey: 'scheme.edu_nbcfdc.name', descKey: 'scheme.edu_nbcfdc.desc', detailKey: 'scheme.edu_nbcfdc.detail' },
  { id: 'ambedkar', nameKey: 'scheme.ambedkar.name', descKey: 'scheme.ambedkar.desc', detailKey: 'scheme.ambedkar.detail' },
  { id: 'cegs_sc', nameKey: 'scheme.cegs_sc.name', descKey: 'scheme.cegs_sc.desc', detailKey: 'scheme.cegs_sc.detail' },
  { id: 'entre_nbcfdc', nameKey: 'scheme.entre_nbcfdc.name', descKey: 'scheme.entre_nbcfdc.desc', detailKey: 'scheme.entre_nbcfdc.detail' },
  { id: 'nsfdc', nameKey: 'scheme.nsfdc.name', descKey: 'scheme.nsfdc.desc', detailKey: 'scheme.nsfdc.detail' },
  { id: 'nskfdc', nameKey: 'scheme.nskfdc.name', descKey: 'scheme.nskfdc.desc', detailKey: 'scheme.nskfdc.detail' },
];

const Schemes = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const expandedFromUrl = searchParams.get('expand');
  const [expanded, setExpanded] = useState<string | null>(expandedFromUrl);

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <button onClick={() => navigate(-1)} className="glass-card-hover p-2 rounded-xl">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
          <h1 className="text-3xl font-bold text-foreground">{t('schemes.title')}</h1>
        </motion.div>

        <div className="space-y-4">
          {allSchemes.map((scheme, i) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative overflow-hidden rounded-2xl"
            >
              {/* Indian flag gradient border */}
              <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-[hsl(30,100%,50%)] via-[hsl(0,0%,100%)] to-[hsl(120,60%,40%)] pointer-events-none" />
              <div className="relative glass-card rounded-2xl m-[2px]">
                <button
                  onClick={() => setExpanded(expanded === scheme.id ? null : scheme.id)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🇮🇳</span>
                    <span className="font-semibold text-foreground">{t(scheme.nameKey)}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: expanded === scheme.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={20} className="text-muted-foreground" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {expanded === scheme.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-border/50 pt-4">
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">{t(scheme.descKey)}</p>
                        <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">{t(scheme.detailKey)}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schemes;
