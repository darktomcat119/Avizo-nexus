import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function LoginPage() {
  const { t } = useTranslation('auth');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.access_token, res.data.user);
      navigate(res.data.user.onboardingCompleted ? '/dashboard' : '/onboarding');
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Invalid credentials');
    } finally { setLoading(false); }
  }

  return (
    <Card className="backdrop-blur-xl bg-[var(--surface)] border-[var(--border)]/50 shadow-glass">
      <h1 className="mb-1 text-xl font-bold text-[var(--text)]">{t('login.title')}</h1>
      <p className="mb-6 text-sm text-[var(--text-2)]">{t('login.subtitle')}</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          id="email" type="email" placeholder="you@email.com"
          label={t('login.email')} value={email} onChange={(e) => setEmail(e.target.value)}
          icon={<Mail size={16} />}
          required autoComplete="email"
        />
        <Input
          id="password" type={showPw ? 'text' : 'password'} placeholder="********"
          label={t('login.password')} value={password} onChange={(e) => setPassword(e.target.value)}
          icon={<Lock size={16} />}
          rightIcon={
            <button type="button" onClick={() => setShowPw(!showPw)} className="hover:text-[var(--text)] transition-colors" tabIndex={-1}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
          required autoComplete="current-password"
        />
        {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs text-[var(--brand)] hover:underline">{t('login.forgotPassword')}</Link>
        </div>
        <Button type="submit" disabled={loading} size="lg" className="w-full mt-1 shadow-glow/20 hover:shadow-glow/40 transition-shadow">
          {loading ? '...' : t('login.submit')}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-[var(--text-2)]">
        {t('login.noAccount')}{' '}
        <Link to="/register" className="text-[var(--brand)] hover:underline font-medium">{t('login.register')}</Link>
      </p>
    </Card>
  );
}
