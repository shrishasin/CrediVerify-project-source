import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface LoginProps {
  onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (signInError) {
      if (signInError.message === 'Invalid login credentials') {
        setError('Profile not found. Please check your email/username or sign up if not registered.');
      } else {
        setError(signInError.message);
      }
      return;
    }

    toast.success('Login successful!');
    onLogin();
    navigate('/application');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card glow p-8 sm:p-10 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-foreground text-center mb-8">{t('login.title')}</h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              {t('login.email')}
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              placeholder="user@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              {t('login.password')}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition pr-12"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-3">
              <p className="text-destructive text-sm text-center">{error}</p>
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full gradient-btn py-3.5 text-base flex items-center justify-center gap-2">
            {loading && <Loader2 size={18} className="animate-spin" />}
            {t('login.submit')}
          </button>
        </form>

        <div className="mt-4 space-y-2">
          <p className="text-center text-sm text-muted-foreground">
            <button className="text-primary hover:underline">{t('login.forgot')}</button>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            {t('login.noAccount')}{' '}
            <button onClick={() => navigate('/signup')} className="text-primary font-medium hover:underline">
              {t('login.createAccount')}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
