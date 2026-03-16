import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { User, Mail, Lock, Eye, EyeOff, AtSign } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function RegisterPage() {
  const { t } = useTranslation('auth');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (f: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((p) => ({ ...p, [f]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      login(res.data.access_token, res.data.user);
      navigate('/onboarding');
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Registration failed');
    } finally { setLoading(false); }
  }

  return (
    <Card className="backdrop-blur-xl bg-[var(--surface)] border-[var(--border)]/50 shadow-glass">
      <h1 className="mb-1 text-xl font-bold text-[var(--text)]">{t('register.title')}</h1>
      <p className="mb-6 text-sm text-[var(--text-2)]">{t('register.subtitle')}</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          id="fullName" type="text" placeholder="John Doe"
          label={t('register.fullName')} value={form.fullName} onChange={set('fullName')}
          icon={<User size={16} />}
          required
        />
        <Input
          id="username" type="text" placeholder="johndoe"
          label={t('register.username')} value={form.username} onChange={set('username')}
          icon={<AtSign size={16} />}
          required
        />
        <Input
          id="email" type="email" placeholder="you@email.com"
          label={t('register.email')} value={form.email} onChange={set('email')}
          icon={<Mail size={16} />}
          required autoComplete="email"
        />
        <Input
          id="password" type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters"
          label={t('register.password')} value={form.password} onChange={set('password')}
          icon={<Lock size={16} />}
          rightIcon={
            <button type="button" onClick={() => setShowPw(!showPw)} className="hover:text-[var(--text)] transition-colors" tabIndex={-1}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
          required autoComplete="new-password"
        />
        {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
        <Button type="submit" disabled={loading} size="lg" className="w-full mt-1 shadow-glow/20 hover:shadow-glow/40 transition-shadow">
          {loading ? '...' : t('register.submit')}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-[var(--text-2)]">
        {t('register.hasAccount')}{' '}
        <Link to="/login" className="text-[var(--brand)] hover:underline font-medium">{t('register.login')}</Link>
      </p>
    </Card>
  );
}
