import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface OTPProps {
  onVerify: () => void;
}

const OTPVerification = ({ onVerify }: OTPProps) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const correctOtp = (location.state as { otp?: string })?.otp || '';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const id = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [timer]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.every(d => d !== '')) {
      const enteredOtp = otp.join('');
      if (enteredOtp === correctOtp) {
        setError('');
        setVerified(true);
        setTimeout(() => {
          onVerify();
          navigate('/application');
        }, 1500);
      } else {
        setError('Invalid OTP. Please check the notification and try again.');
        toast.error('Wrong OTP entered. Please try again.');
      }
    }
  };

  const handleResend = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    // Update the stored correct OTP via replacing location state
    window.history.replaceState({ otp: newOtp }, '');
    toast('📲 New OTP Sent', {
      description: `Your new verification code is: ${newOtp}`,
      duration: 30000,
    });
    setOtp(['', '', '', '', '', '']);
    setError('');
    setTimer(30);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card glow p-8 sm:p-10 w-full max-w-md text-center"
      >
        {verified ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10 }}
            className="py-10"
          >
            <CheckCircle className="mx-auto text-success" size={72} />
            <p className="mt-4 text-xl font-semibold text-foreground">Verified!</p>
          </motion.div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-2">{t('otp.title')}</h2>
            <p className="text-muted-foreground text-sm mb-8">{t('otp.sent')}</p>

            <div className="flex gap-3 justify-center mb-8">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-14 text-center text-xl font-bold rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                />
              ))}
            </div>

            <button
              onClick={handleVerify}
              disabled={otp.some(d => d === '')}
              className="w-full gradient-btn py-3.5 text-base disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t('otp.verify')}
            </button>

            {error && <p className="text-destructive text-sm mt-3">{error}</p>}

            <div className="mt-4 text-sm text-muted-foreground">
              {timer > 0 ? (
                <span>{t('otp.timer')} {timer}s</span>
              ) : (
                <button onClick={handleResend} className="text-primary hover:underline">
                  {t('otp.resend')}
                </button>
              )}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default OTPVerification;
