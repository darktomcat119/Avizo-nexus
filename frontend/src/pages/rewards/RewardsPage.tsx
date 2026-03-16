import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Zap, Trophy, Clock, Gift, ChevronRight, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

const EARN_RULES = [
  { action: 'dailyCheckin', tokens: 5 },
  { action: 'logVitals', tokens: 10 },
  { action: 'completeMission', tokens: 15 },
  { action: 'weekStreak', tokens: 25 },
  { action: 'mindfulness', tokens: 5 },
  { action: 'labTest', tokens: 20 },
];

const MOCK_REWARDS = [
  { id: 1, title: 'Consulta Nutricionista', desc: '30 min session', cost: 50, category: 'Health' },
  { id: 2, title: 'Desconto Farmácia', desc: '10% off', cost: 30, category: 'Discount' },
  { id: 3, title: 'Sessão Massagem', desc: '20 min relaxation', cost: 75, category: 'Wellness' },
  { id: 4, title: 'Kit Meditação', desc: '1 month premium access', cost: 40, category: 'Mind' },
];

export function RewardsPage() {
  const { t } = useTranslation('rewards');
  const { user } = useAuth();
  const [tab, setTab] = useState<'overview' | 'history' | 'rewards'>('overview');

  const { data: tokenData } = useQuery({
    queryKey: ['tokens', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/tokens`).then((r) => r.data),
    enabled: !!user,
  });

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ['token-transactions', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/tokens/transactions`).then((r) => r.data),
    enabled: !!user,
  });

  const balance = tokenData?.balance ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
            <Gift size={22} className="text-[var(--warning)]" />{t('title')}
          </h1>
          <p className="text-sm text-[var(--text-2)]">{t('subtitle')}</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--warning)]/20 bg-[var(--warning)]/5 px-5 py-3">
          <Zap size={22} className="text-[var(--warning)]" />
          <div>
            <p className="text-xs text-[var(--text-2)]">{t('yourBalance')}</p>
            <p className="text-2xl font-bold text-[var(--warning)]">{balance} <span className="text-sm">$AVZO</span></p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-[var(--bg-3)] p-1">
        {(['overview', 'history', 'rewards'] as const).map((tb) => (
          <button key={tb} onClick={() => setTab(tb)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${tab === tb ? 'bg-[var(--brand)] text-white' : 'text-[var(--text-2)] hover:text-[var(--text)]'}`}>
            {String(t(`tabs.${tb}`))}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="grid gap-4 lg:grid-cols-3">
          {/* How to Earn */}
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-1.5"><Trophy size={13} className="text-[var(--warning)]" />{t('howToEarn')}</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2.5">
                {EARN_RULES.map((r) => (
                  <div key={r.action} className="flex items-center justify-between rounded-xl bg-[var(--bg-3)] px-3 py-2.5">
                    <span className="text-sm text-[var(--text)]">{String(t(`earn.${r.action}`))}</span>
                    <Badge variant="brand">+{r.tokens} $AVZO</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-1.5"><Clock size={13} />{t('recentTransactions')}</CardTitle></CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <p className="py-4 text-center text-xs text-[var(--text-3)]">{t('noTransactions')}</p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {transactions.slice(0, 6).map((tx: any) => (
                    <div key={tx.id} className="flex items-center justify-between rounded-xl bg-[var(--bg-3)] px-3 py-2.5">
                      <div>
                        <p className="text-sm text-[var(--text)]">{tx.description}</p>
                        <p className="text-xs text-[var(--text-3)]">{new Date(tx.createdAt).toLocaleDateString('pt-BR')}</p>
                      </div>
                      <span className={`text-sm font-bold ${tx.amount > 0 ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                        {tx.amount > 0 ? '+' : ''}{tx.amount}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-1.5"><Star size={13} className="text-[var(--brand)]" />{t('howItWorks')}</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-sm font-bold text-[var(--brand)]">{step}</div>
                    <div>
                      <p className="text-sm font-medium text-[var(--text)]">{String(t(`steps.s${step}.title`))}</p>
                      <p className="text-xs text-[var(--text-2)]">{String(t(`steps.s${step}.desc`))}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* History Tab */}
      {tab === 'history' && (
        <Card>
          <CardHeader><CardTitle>{t('transactionHistory')}</CardTitle></CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <p className="py-6 text-center text-xs text-[var(--text-3)]">{t('noTransactions')}</p>
            ) : (
              <div className="flex flex-col gap-2">
                {transactions.map((tx: any) => (
                  <div key={tx.id} className="flex items-center justify-between rounded-xl bg-[var(--bg-3)] px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-[var(--text)]">{tx.description}</p>
                      <p className="text-xs text-[var(--text-3)]">{tx.category} - {new Date(tx.createdAt).toLocaleString('pt-BR')}</p>
                    </div>
                    <span className={`text-sm font-bold ${tx.amount > 0 ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount} $AVZO
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Rewards Tab */}
      {tab === 'rewards' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {MOCK_REWARDS.map((r) => (
            <Card key={r.id} className="overflow-hidden">
              <div className="h-1 bg-[var(--warning)]" />
              <CardContent className="pt-5">
                <Badge variant="muted" className="mb-2">{r.category}</Badge>
                <h3 className="text-base font-semibold text-[var(--text)]">{r.title}</h3>
                <p className="text-xs text-[var(--text-2)] mt-1">{r.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-[var(--warning)]">{r.cost} $AVZO</span>
                  <Button size="sm" disabled={balance < r.cost} className={balance < r.cost ? 'opacity-50' : ''}>
                    {String(t('redeem'))} <ChevronRight size={14} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
