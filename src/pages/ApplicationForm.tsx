import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, Zap, Building, FileCheck, Upload } from 'lucide-react';
import FileUploadBox, { UploadedFile } from '@/components/FileUploadBox';
import { saveApplication, uploadDocuments } from '@/services/applicationService';
import { toast } from '@/hooks/use-toast';

export interface FormData {
  fullName: string; age: string; address: string; aadhaar: string; mobile: string;
  income: string; employment: string; employmentOther: string; experience: string;
  electricity: string; water: string; recharge: string;
  savings: string; bankYears: string; loans: string; emi: string;
}

export interface UploadedFiles {
  electricityBills: UploadedFile[];
  waterBills: UploadedFile[];
  rechargeBills: UploadedFile[];
  salarySlips: UploadedFile[];
}

const defaultForm: FormData = {
  fullName: '', age: '', address: '', aadhaar: '', mobile: '',
  income: '', employment: '', employmentOther: '', experience: '',
  electricity: '', water: '', recharge: '',
  savings: '', bankYears: '', loans: '', emi: '',
};

const defaultUploads: UploadedFiles = {
  electricityBills: [],
  waterBills: [],
  rechargeBills: [],
  salarySlips: [],
};

interface ApplicationFormProps {
  onSubmit: (data: FormData, uploads: UploadedFiles) => void;
}

const ApplicationForm = ({ onSubmit }: ApplicationFormProps) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(defaultForm);
  const [uploads, setUploads] = useState<UploadedFiles>(defaultUploads);

  const steps = [
    { icon: User, label: t('step.personal') },
    { icon: Briefcase, label: t('step.income') },
    { icon: Zap, label: t('step.utility') },
    { icon: Building, label: t('step.banking') },
    { icon: FileCheck, label: t('step.documents') },
  ];

  const set = (key: keyof FormData, value: string) => setForm({ ...form, [key]: value });
  const setUpload = (key: keyof UploadedFiles, files: UploadedFile[]) =>
    setUploads({ ...uploads, [key]: files });

  const onlyNumbers = (val: string) => val.replace(/[^0-9]/g, '');
  const onlyAlpha = (val: string) => val.replace(/[^a-zA-Z\s]/g, '');
  const onlyAadhaar = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '');
    return digits.length > 4 && digits.length <= 8
      ? digits.slice(0, 4) + '-' + digits.slice(4)
      : digits.length > 8
      ? digits.slice(0, 4) + '-' + digits.slice(4, 8) + '-' + digits.slice(8, 12)
      : digits;
  };
  const onlyMobile = (val: string) => val.replace(/[^0-9+]/g, '').slice(0, 13);

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const applicationId = await saveApplication(form);
      if (uploads.electricityBills.length || uploads.waterBills.length || uploads.rechargeBills.length || uploads.salarySlips.length) {
        await uploadDocuments(applicationId, uploads);
      }
      onSubmit(form, uploads);
      navigate('/dashboard');
    } catch (err: any) {
      console.error('Submit error:', err);
      toast({ title: 'Error', description: err.message || 'Failed to save application', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = "w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition text-sm";
  const labelCls = "block text-sm font-medium text-muted-foreground mb-1.5";
  const selectCls = inputCls;
  const sectionTitleCls = "text-base font-semibold text-foreground mb-1";
  const sectionDescCls = "text-xs text-muted-foreground mb-4";

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <div><label className={labelCls}>{t('form.fullname')}</label><input className={inputCls} value={form.fullName} onChange={e => set('fullName', onlyAlpha(e.target.value))} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls}>{t('form.age')}</label><input className={inputCls} inputMode="numeric" value={form.age} onChange={e => set('age', onlyNumbers(e.target.value).slice(0, 3))} /></div>
              <div><label className={labelCls}>{t('form.mobile')}</label><input className={inputCls} inputMode="tel" value={form.mobile} onChange={e => set('mobile', onlyMobile(e.target.value))} placeholder="+91" /></div>
            </div>
            <div><label className={labelCls}>{t('form.address')}</label><textarea className={inputCls + ' resize-none'} rows={2} value={form.address} onChange={e => set('address', e.target.value)} /></div>
            <div><label className={labelCls}>{t('form.aadhaar')}</label><input className={inputCls} inputMode="numeric" value={form.aadhaar} onChange={e => set('aadhaar', onlyAadhaar(e.target.value))} placeholder="XXXX-XXXX-XXXX" maxLength={14} /></div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <label className={labelCls}>{t('form.income')}</label>
              <select className={selectCls} value={form.income} onChange={e => set('income', e.target.value)}>
                <option value="">--</option>
                <option value="below50k">{'< ₹50,000'}</option>
                <option value="50k-1l">₹50,000 – ₹1,00,000</option>
                <option value="1l-3l">₹1,00,000 – ₹3,00,000</option>
                <option value="3l-5l">₹3,00,000 – ₹5,00,000</option>
                <option value="above5l">{'> ₹5,00,000'}</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>{t('form.employment')}</label>
              <select className={selectCls} value={form.employment} onChange={e => { set('employment', e.target.value); if (e.target.value !== 'other') set('employmentOther', ''); }}>
                <option value="">--</option>
                <option value="unemployed">{t('emp.unemployed')}</option>
                <option value="daily">{t('emp.daily')}</option>
                <option value="student">{t('emp.student')}</option>
                <option value="self">{t('emp.self')}</option>
                <option value="private">{t('emp.private')}</option>
                <option value="other">{t('emp.other')}</option>
              </select>
            </div>
            {form.employment === 'other' && (
              <div>
                <label className={labelCls}>{t('emp.other.specify')}</label>
                <input className={inputCls} value={form.employmentOther} onChange={e => set('employmentOther', e.target.value)} placeholder={t('emp.other.placeholder')} />
              </div>
            )}
            <div><label className={labelCls}>{t('form.experience')}</label><input className={inputCls} inputMode="numeric" value={form.experience} onChange={e => set('experience', onlyNumbers(e.target.value).slice(0, 2))} /></div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            {(['electricity', 'water', 'recharge'] as const).map(key => (
              <div key={key}>
                <label className={labelCls}>{t(`form.${key}`)}</label>
                <select className={selectCls} value={form[key]} onChange={e => set(key, e.target.value)}>
                  <option value="">--</option>
                  <option value="regular">{t('pay.regular')}</option>
                  <option value="irregular">{t('pay.irregular')}</option>
                  <option value="none">{t('pay.none')}</option>
                </select>
              </div>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div>
              <label className={labelCls}>{t('form.savings')}</label>
              <div className="flex gap-3">
                {['yes', 'no'].map(v => (
                  <button key={v} type="button" onClick={() => set('savings', v)}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium transition ${form.savings === v ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-muted'}`}>
                    {t(v)}
                  </button>
                ))}
              </div>
            </div>
            <div><label className={labelCls}>{t('form.bankyears')}</label><input className={inputCls} inputMode="numeric" value={form.bankYears} onChange={e => set('bankYears', onlyNumbers(e.target.value).slice(0, 2))} /></div>
            <div>
              <label className={labelCls}>{t('form.loans')}</label>
              <div className="flex gap-3">
                {['yes', 'no'].map(v => (
                  <button key={v} type="button" onClick={() => set('loans', v)}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium transition ${form.loans === v ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-muted'}`}>
                    {t(v)}
                  </button>
                ))}
              </div>
            </div>
            {form.loans === 'yes' && (
              <div>
                <label className={labelCls}>{t('form.emi')}</label>
                <select className={selectCls} value={form.emi} onChange={e => set('emi', e.target.value)}>
                  <option value="">--</option>
                  <option value="below2k">{'< ₹2,000'}</option>
                  <option value="2k-5k">₹2,000 – ₹5,000</option>
                  <option value="5k-10k">₹5,000 – ₹10,000</option>
                  <option value="above10k">{'> ₹10,000'}</option>
                </select>
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            {/* Section 1: Utility Payment Records */}
            <div>
              <h4 className={sectionTitleCls}>📄 {t('docs.utility.title')}</h4>
              <p className={sectionDescCls}>{t('docs.utility.purpose')}</p>

              <div className="space-y-5">
                <FileUploadBox
                  label={t('docs.electricity')}
                  condition={t('docs.condition.years')}
                  files={uploads.electricityBills}
                  onFilesChange={f => setUpload('electricityBills', f)}
                />
                <FileUploadBox
                  label={t('docs.water')}
                  condition={t('docs.condition.years')}
                  files={uploads.waterBills}
                  onFilesChange={f => setUpload('waterBills', f)}
                />
                <FileUploadBox
                  label={t('docs.recharge')}
                  condition={t('docs.condition.years')}
                  files={uploads.rechargeBills}
                  onFilesChange={f => setUpload('rechargeBills', f)}
                />
              </div>

              <p className="text-xs text-muted-foreground mt-3 italic">
                📝 {t('docs.utility.note')}
              </p>
            </div>

            {/* Section 2: Income & Employment Verification */}
            <div className="border-t border-border pt-5">
              <h4 className={sectionTitleCls}>💼 {t('docs.income.title')}</h4>
              <p className={sectionDescCls}>{t('docs.income.purpose')}</p>

              <FileUploadBox
                label={t('docs.salary')}
                condition={t('docs.condition.salary')}
                files={uploads.salarySlips}
                onFilesChange={f => setUpload('salarySlips', f)}
              />

              <p className="text-xs text-muted-foreground mt-3 italic">
                📝 {t('docs.income.note')}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card glow p-6 sm:p-8 w-full max-w-lg"
      >
        {/* Stepper */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center">
              <button
                type="button"
                onClick={() => setStep(i)}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors cursor-pointer ${
                  i <= step ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:bg-muted'
                }`}
                title={s.label}
              >
                <s.icon size={16} />
              </button>
              {i < steps.length - 1 && (
                <div className={`w-5 sm:w-10 h-0.5 mx-0.5 sm:mx-1 transition-colors ${i < step ? 'bg-primary' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-5 text-center">{steps[step].label}</h3>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className={step === 4 ? 'max-h-[55vh] overflow-y-auto pr-1' : ''}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="flex-1 glass-card-hover py-3 text-sm font-medium text-foreground">
              {t('step.back')}
            </button>
          )}
          {step < 4 ? (
            <button onClick={() => setStep(step + 1)} className="flex-1 gradient-btn py-3 text-sm">
              {t('step.next')}
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting} className="flex-1 gradient-btn py-3 text-sm disabled:opacity-50">
              {submitting ? 'Saving...' : t('step.submit')}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ApplicationForm;
