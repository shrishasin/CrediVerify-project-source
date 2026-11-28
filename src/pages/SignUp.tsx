import { useState, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Download, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import jsPDF from 'jspdf';

const SignUp = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    mobile: '',
    aadhaar: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setError('');
    if (field === 'firstName' || field === 'lastName') {
      value = value.replace(/[^a-zA-Z\s]/g, '');
    }
    if (field === 'mobile') {
      value = value.replace(/[^0-9+]/g, '').slice(0, 13);
    }
    if (field === 'aadhaar') {
      const digits = value.replace(/\D/g, '').slice(0, 12);
      value = digits.replace(/(\d{4})(?=\d)/g, '$1-');
    }
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const downloadRegistration = useCallback(() => {
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    let y = 20;

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(33, 37, 41);
    doc.text('Registration Confirmation', pageW / 2, y, { align: 'center' });
    y += 8;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(130, 130, 130);
    doc.text(`Date: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, pageW / 2, y, { align: 'center' });
    y += 14;

    doc.setDrawColor(52, 152, 219);
    doc.setLineWidth(0.5);
    doc.line(14, y, pageW - 14, y);
    y += 10;

    const addRow = (label: string, value: string) => {
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(100, 100, 100);
      doc.text(label, 14, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(33, 37, 41);
      doc.text(value || 'N/A', 80, y);
      y += 9;
    };

    addRow(t('signup.firstName'), form.firstName);
    addRow(t('signup.lastName'), form.lastName || 'N/A');
    addRow(t('signup.dob'), form.dob);
    addRow(t('signup.mobile'), form.mobile);
    addRow(t('signup.aadhaar'), form.aadhaar);
    addRow('Email', form.email);

    y += 10;
    doc.setFontSize(9);
    doc.setTextColor(130, 130, 130);
    doc.text('This is a system-generated registration confirmation from CrediVerify.', pageW / 2, y, { align: 'center' });

    doc.save(`Registration_${form.firstName.replace(/\s+/g, '_')}.pdf`);
  }, [form, t]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.dob || !form.mobile || !form.aadhaar || !form.email || !form.password) {
      setError(t('signup.error'));
      return;
    }
    if (form.aadhaar.replace(/\D/g, '').length !== 12) {
      setError(t('signup.aadhaarError'));
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          first_name: form.firstName,
          last_name: form.lastName || null,
          dob: form.dob,
          mobile: form.mobile,
          aadhaar: form.aadhaar,
        },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    // Sign out after signup so user logs in explicitly
    await supabase.auth.signOut();
    toast.success(t('signup.success'));
    setSubmitted(true);
  };

  const fields = [
    { key: 'firstName', label: t('signup.firstName'), placeholder: 'John', required: true, type: 'text' },
    { key: 'lastName', label: t('signup.lastName'), placeholder: 'Doe', required: false, type: 'text' },
    { key: 'dob', label: t('signup.dob'), placeholder: '', required: true, type: 'date' },
    { key: 'mobile', label: t('signup.mobile'), placeholder: '+91 9876543210', required: true, type: 'tel' },
    { key: 'aadhaar', label: t('signup.aadhaar'), placeholder: 'XXXX-XXXX-XXXX', required: true, type: 'text' },
    { key: 'email', label: 'Email', placeholder: 'user@example.com', required: true, type: 'email' },
    { key: 'password', label: 'Password', placeholder: '••••••••', required: true, type: 'password' },
  ];

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card glow p-8 sm:p-10 w-full max-w-md text-center"
        >
          <CheckCircle className="mx-auto text-success mb-4" size={48} />
          <h2 className="text-2xl font-bold text-foreground mb-2">{t('signup.success')}</h2>
          <p className="text-muted-foreground mb-6">Your registration details are ready to download.</p>
          <div className="flex flex-col gap-3">
            <button onClick={downloadRegistration} className="gradient-btn py-3 flex items-center justify-center gap-2">
              <Download size={18} /> Download Registration PDF
            </button>
            <button onClick={() => navigate('/login')} className="glass-card-hover py-3 font-semibold text-foreground">
              {t('signup.loginLink')}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card glow p-8 sm:p-10 w-full max-w-md relative overflow-hidden"
      >
        <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[hsl(var(--primary)/0.1)] blur-2xl" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-[hsl(var(--accent)/0.1)] blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl gradient-btn flex items-center justify-center p-0">
              <UserPlus size={22} />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{t('signup.title')}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ key, label, placeholder, required, type }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-muted-foreground mb-1.5">
                  {label} {!required && <span className="text-muted-foreground/60">({t('signup.optional')})</span>}
                </label>
                <input
                  type={type}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--glass)/0.5)] backdrop-blur-sm border border-[hsl(var(--glass-border)/0.4)] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder={placeholder}
                  required={required}
                />
              </div>
            ))}

            {error && <p className="text-destructive text-sm text-center">{error}</p>}

            <button type="submit" disabled={loading} className="w-full gradient-btn py-3.5 text-base mt-2 flex items-center justify-center gap-2">
              {loading && <Loader2 size={18} className="animate-spin" />}
              {t('signup.submit')}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t('signup.hasAccount')}{' '}
            <button onClick={() => navigate('/login')} className="text-primary font-medium hover:underline">
              {t('signup.loginLink')}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
