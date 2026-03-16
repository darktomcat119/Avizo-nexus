import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { api } from '../../lib/api';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function ForgotPasswordPage() {
  const { t } = useTranslation('auth');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    try { await api.post('/auth/forgot-password', { email }); setSent(true); }
    finally { setLoading(false); }
  }

  if (sent) return (
    <Card className="backdrop-blur-xl bg-[var(--surface)] border-[var(--border)]/50 shadow-glass">
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--success)]/10">
          <CheckCircle size={28} className="text-[var(--success)]" />
        </div>
        <p className="text-sm text-[var(--text-2)]">{t('forgotPassword.sent')}</p>
        <Link to="/login" className="text-sm text-[var(--brand)] hover:underline">{t('forgotPassword.backToLogin')}</Link>
      </div>
    </Card>
  );

  return (
    <Card className="backdrop-blur-xl bg-[var(--surface)] border-[var(--border)]/50 shadow-glass">
      <h1 className="mb-1 text-xl font-bold text-[var(--text)]">{t('forgotPassword.title')}</h1>
      <p className="mb-6 text-sm text-[var(--text-2)]">{t('forgotPassword.subtitle')}</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          id="email" type="email" placeholder="you@email.com"
          label={t('forgotPassword.email')} value={email} onChange={(e) => setEmail(e.target.value)}
          icon={<Mail size={16} />}
          required
        />
        <Button type="submit" disabled={loading} size="lg" className="w-full shadow-glow/20 hover:shadow-glow/40 transition-shadow">
          {loading ? '...' : t('forgotPassword.submit')}
        </Button>
      </form>
      <Link to="/login" className="mt-5 flex items-center justify-center gap-1.5 text-sm text-[var(--text-2)] hover:text-[var(--text)]">
        <ArrowLeft size={14} />{t('forgotPassword.backToLogin')}
      </Link>
    </Card>
  );
}
