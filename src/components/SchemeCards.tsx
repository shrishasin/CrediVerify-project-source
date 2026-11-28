import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

interface Scheme {
  id: string;
  nameKey: string;
  descKey: string;
}

const allSchemes: Scheme[] = [
  { id: 'pmmy', nameKey: 'scheme.pmmy.name', descKey: 'scheme.pmmy.desc' },
  { id: 'pmjdy', nameKey: 'scheme.pmjdy.name', descKey: 'scheme.pmjdy.desc' },
  { id: 'mudra', nameKey: 'scheme.mudra.name', descKey: 'scheme.mudra.desc' },
  { id: 'standup', nameKey: 'scheme.standup.name', descKey: 'scheme.standup.desc' },
  { id: 'pmegp', nameKey: 'scheme.pmegp.name', descKey: 'scheme.pmegp.desc' },
  { id: 'daysrlm', nameKey: 'scheme.daysrlm.name', descKey: 'scheme.daysrlm.desc' },
  { id: 'pmay', nameKey: 'scheme.pmay.name', descKey: 'scheme.pmay.desc' },
  { id: 'kcc', nameKey: 'scheme.kcc.name', descKey: 'scheme.kcc.desc' },
  { id: 'edu_nbcfdc', nameKey: 'scheme.edu_nbcfdc.name', descKey: 'scheme.edu_nbcfdc.desc' },
  { id: 'ambedkar', nameKey: 'scheme.ambedkar.name', descKey: 'scheme.ambedkar.desc' },
  { id: 'cegs_sc', nameKey: 'scheme.cegs_sc.name', descKey: 'scheme.cegs_sc.desc' },
  { id: 'entre_nbcfdc', nameKey: 'scheme.entre_nbcfdc.name', descKey: 'scheme.entre_nbcfdc.desc' },
  { id: 'nsfdc', nameKey: 'scheme.nsfdc.name', descKey: 'scheme.nsfdc.desc' },
  { id: 'nskfdc', nameKey: 'scheme.nskfdc.name', descKey: 'scheme.nskfdc.desc' },
];

const SchemeCards = () => {
  const { t } = useLanguage();
  const [currentSet, setCurrentSet] = useState(0);
  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  const setsCount = Math.ceil(allSchemes.length / 4);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlippedCard(null);
      setCurrentSet((prev) => (prev + 1) % setsCount);
    }, 10000);
    return () => clearInterval(interval);
  }, [setsCount]);

  const visibleSchemes = allSchemes.slice(currentSet * 4, currentSet * 4 + 4);

  return (
    <section className="container mx-auto px-4 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-center text-foreground mb-12"
      >
        {t('home.schemes')}
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="wait">
          {visibleSchemes.map((scheme) => (
            <motion.div
              key={`${currentSet}-${scheme.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="perspective-1000"
              style={{ perspective: '1000px' }}
              onMouseEnter={() => setFlippedCard(scheme.id)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div
                className="relative w-full h-64 transition-transform duration-700"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: flippedCard === scheme.id ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 glass-card flex flex-col items-center justify-center p-6 cursor-pointer hover:shadow-xl transition-shadow overflow-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  {/* Indian flag gradient at top */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[hsl(30,100%,50%)] via-[hsl(0,0%,100%)] to-[hsl(120,60%,40%)]" />
                  <span className="text-2xl mb-2">🇮🇳</span>
                  <h3 className="text-xl font-bold text-foreground text-center">{t(scheme.nameKey)}</h3>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 glass-card flex flex-col justify-between p-5 overflow-hidden"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  {/* Indian flag gradient at top */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[hsl(30,100%,50%)] via-[hsl(0,0%,100%)] to-[hsl(120,60%,40%)]" />
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">{t(scheme.descKey)}</p>
                  <a
                    href={`/schemes?expand=${scheme.id}`}
                    className="text-primary font-semibold text-sm hover:underline mt-2 inline-block"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: setsCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrentSet(i); setFlippedCard(null); }}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === currentSet ? 'bg-primary scale-125' : 'bg-muted-foreground/30'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default SchemeCards;
