import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Home, LayoutDashboard, FileText, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header = ({ isLoggedIn, onLogout }: HeaderProps) => {
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 glass-card rounded-none border-x-0 border-t-0">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <div className="w-9 h-9 rounded-xl gradient-btn flex items-center justify-center text-sm font-bold p-0">
            <ShieldCheck size={20} />
          </div>
          <span className="font-bold text-lg text-foreground hidden sm:block">CrediVerify</span>
        </div>

        {isLoggedIn && (
          <nav className="hidden md:flex items-center gap-1">
            {[
              { path: '/', icon: Home, label: t('nav.home') },
              { path: '/application', icon: FileText, label: t('nav.application') },
              { path: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
            ].map(({ path, icon: Icon, label }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(path) ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="glass-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            {lang === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 English'}
          </button>

          {isLoggedIn ? (
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">{t('nav.logout')}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/login')}
                className="gradient-btn text-sm py-1.5 px-4"
              >
                {t('nav.login')}
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="glass-card-hover text-sm py-1.5 px-4 font-semibold text-foreground"
              >
                {t('nav.signup')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
