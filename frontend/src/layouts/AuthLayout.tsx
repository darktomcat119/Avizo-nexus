import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import logoNexus from '../assets/logo-nexus.png';
import { AuthBackgroundCanvas } from '../components/AuthBackgroundCanvas';

export function AuthLayout() {
  const { i18n } = useTranslation();
  const { theme, toggle } = useTheme();
  const isEn = i18n.language === 'en';
  const toggleLang = () => i18n.changeLanguage(isEn ? 'pt-BR' : 'en');

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
        <AuthBackgroundCanvas />
      </div>

      {/* Top-right controls */}
      <div className="fixed top-4 right-4 z-20 flex items-center gap-1.5">
        <button onClick={toggleLang}
          className="flex h-8 items-center rounded-lg bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text-2)] backdrop-blur-md border border-[var(--border)] transition-colors hover:text-[var(--text)]">
          {isEn ? 'PT' : 'EN'}
        </button>
        <button onClick={toggle}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--text-2)] backdrop-blur-md border border-[var(--border)] transition-colors hover:text-[var(--text)]"
          aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
      </div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-10 flex flex-col items-center">
          <img src={logoNexus} alt="Avizo Nexus" className="h-28 w-auto max-w-[360px] sm:h-32 sm:max-w-[420px] object-contain object-center" />
        </div>
        <Outlet />
      </div>
    </div>
  );
}
