import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SchemeMatch {
  nameKey: string;
  id: string;
  status: 'approved' | 'conditional' | 'rejected';
}

const schemesData: SchemeMatch[] = [
  { id: 'pmmy', nameKey: 'scheme.pmmy.name', status: 'approved' },
  { id: 'pmjdy', nameKey: 'scheme.pmjdy.name', status: 'approved' },
  { id: 'mudra', nameKey: 'scheme.mudra.name', status: 'conditional' },
  { id: 'standup', nameKey: 'scheme.standup.name', status: 'conditional' },
  { id: 'pmegp', nameKey: 'scheme.pmegp.name', status: 'approved' },
  { id: 'daysrlm', nameKey: 'scheme.daysrlm.name', status: 'rejected' },
  { id: 'pmay', nameKey: 'scheme.pmay.name', status: 'conditional' },
  { id: 'kcc', nameKey: 'scheme.kcc.name', status: 'approved' },
  { id: 'edu_nbcfdc', nameKey: 'scheme.edu_nbcfdc.name', status: 'approved' },
  { id: 'ambedkar', nameKey: 'scheme.ambedkar.name', status: 'conditional' },
  { id: 'cegs_sc', nameKey: 'scheme.cegs_sc.name', status: 'approved' },
  { id: 'entre_nbcfdc', nameKey: 'scheme.entre_nbcfdc.name', status: 'approved' },
  { id: 'nsfdc', nameKey: 'scheme.nsfdc.name', status: 'conditional' },
  { id: 'nskfdc', nameKey: 'scheme.nskfdc.name', status: 'conditional' },
];

const statusConfig = {
  approved: { icon: CheckCircle, cls: 'border-[hsl(var(--success))] bg-[hsl(var(--success)/0.08)]', text: 'text-[hsl(var(--success))]' },
  conditional: { icon: AlertTriangle, cls: 'border-[hsl(var(--warning))] bg-[hsl(var(--warning)/0.08)]', text: 'text-[hsl(var(--warning))]' },
  rejected: { icon: XCircle, cls: 'border-[hsl(var(--destructive))] bg-[hsl(var(--destructive)/0.08)]', text: 'text-[hsl(var(--destructive))]' },
};

const CreditDashboardPreview = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="container mx-auto px-4 py-16" id="schemes-detail">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold text-center text-foreground mb-4">
          {t('home.creditDash')}
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          {t('home.creditDash.sub')}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {schemesData.map((scheme, i) => {
            const cfg = statusConfig[scheme.status];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={scheme.nameKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                onClick={() => navigate(`/schemes?expand=${scheme.id}`)}
                className={`relative cursor-pointer glass-card border-2 ${cfg.cls} p-5 rounded-2xl flex items-start gap-3 hover:shadow-md transition-shadow overflow-hidden`}
              >
                {/* Indian flag gradient at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(30,100%,50%)] via-[hsl(0,0%,100%)] to-[hsl(120,60%,40%)]" />
                <Icon className={`${cfg.text} shrink-0 mt-0.5`} size={20} />
                <div>
                  <p className="font-semibold text-foreground text-sm">{t(scheme.nameKey)}</p>
                  <p className={`text-xs font-medium ${cfg.text} mt-1`}>
                    {scheme.status === 'approved' ? t('dash.approved') : scheme.status === 'conditional' ? t('dash.conditional') : t('dash.rejected')}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default CreditDashboardPreview;
