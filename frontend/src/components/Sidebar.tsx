import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Activity, Utensils, Brain, Gift, User, Stethoscope, LogOut, Sun, Moon, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';
import logoNexus from '../assets/logo-nexus.png';

const NAV = [
  { key: 'dashboard', path: '/dashboard', icon: LayoutDashboard },
  { key: 'vitals',    path: '/vitals',    icon: Activity },
  { key: 'nutrition', path: '/nutrition', icon: Utensils },
  { key: 'mind',      path: '/mind',      icon: Brain },
  { key: 'rewards',   path: '/rewards',   icon: Gift },
  { key: 'doctors',   path: '/doctors',   icon: Stethoscope },
  { key: 'profile',   path: '/profile',   icon: User },
] as const;

export function Sidebar() {
  const { t, i18n } = useTranslation('common');
  const { logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const isEn = i18n.language === 'en';
  const toggleLang = () => i18n.changeLanguage(isEn ? 'pt-BR' : 'en');

  return (
    <aside className="flex h-screen w-16 flex-col items-center border-r border-[var(--border)] bg-[var(--bg-2)] py-5 lg:w-56 lg:items-start lg:px-3">
      <div className="mb-8 flex items-center justify-center lg:justify-start px-1 min-h-[36px]">
        <div className="rounded-lg bg-black/90 px-2 py-1.5 flex items-center justify-center w-9 h-9 lg:w-auto lg:min-w-[120px] lg:h-8">
          <img src={logoNexus} alt="Avizo Nexus" className="h-5 w-auto max-w-[100px] object-contain shrink-0 lg:h-6 lg:max-w-[130px]" />
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 w-full">
        {NAV.map(({ key, path, icon: Icon }) => (
          <NavLink key={path} to={path}
            className={({ isActive }) => cn(
              'flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm transition-all',
              isActive ? 'bg-[var(--brand)]/10 text-[var(--brand)] font-medium' : 'text-[var(--text-2)] hover:bg-[var(--surface)] hover:text-[var(--text)]',
            )}
          >
            <Icon size={18} strokeWidth={1.8} className="shrink-0" />
            <span className="hidden lg:block">{t(`nav.${key}`)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col gap-1 w-full">
        <button onClick={toggleLang} className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-[var(--text-2)] hover:bg-[var(--surface)] hover:text-[var(--text)] w-full">
          <Languages size={18} strokeWidth={1.8} />
          <span className="hidden lg:block">{isEn ? 'Português' : 'English'}</span>
        </button>
        <button onClick={toggle} className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-[var(--text-2)] hover:bg-[var(--surface)] hover:text-[var(--text)] w-full">
          {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
          <span className="hidden lg:block">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button onClick={() => { logout(); navigate('/login'); }} className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-[var(--text-2)] hover:bg-[var(--danger)]/10 hover:text-[var(--danger)] w-full">
          <LogOut size={18} strokeWidth={1.8} />
          <span className="hidden lg:block">{t('nav.logout')}</span>
        </button>
      </div>
    </aside>
  );
}
