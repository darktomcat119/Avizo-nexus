import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Activity, Heart, Droplets, Thermometer, Bell, RefreshCw, Zap,
  Calendar, Video, TrendingUp, Footprints, Flame,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { getGreeting } from '../../lib/utils';

const VITAL_ICONS: Record<string, React.ElementType> = {
  heart_rate: Heart, oxygen: Droplets, temperature: Thermometer,
  glucose: Activity, blood_pressure: Activity, respiratory_rate: Activity,
  stress_index: TrendingUp, sleep_score: Activity,
};

const STATUS_VARIANT: Record<string, 'normal' | 'warning' | 'critical' | 'muted'> = {
  normal: 'normal', warning: 'warning', critical: 'critical',
  good: 'normal', excellent: 'normal', fair: 'warning', poor: 'critical',
};

const ALERT_ICON_COLOR: Record<string, string> = {
  danger: 'text-[var(--danger)]', warning: 'text-[var(--warning)]',
  info: 'text-[var(--info)]', success: 'text-[var(--success)]',
};

const ALERT_BG: Record<string, string> = {
  danger: 'border-l-[var(--danger)] bg-[var(--danger)]/5',
  warning: 'border-l-[var(--warning)] bg-[var(--warning)]/5',
  info: 'border-l-[var(--info)] bg-[var(--info)]/5',
  success: 'border-l-[var(--success)] bg-[var(--success)]/5',
};

export function DashboardPage() {
  const { t } = useTranslation('dashboard');
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: scoreData } = useQuery({
    queryKey: ['health-score', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/health-score/latest`).then((r) => r.data),
    enabled: !!user,
  });

  const { data: vitals = [] } = useQuery<any[]>({
    queryKey: ['vitals-latest', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/vitals/latest`).then((r) => r.data),
    enabled: !!user,
  });

  const { data: alerts = [] } = useQuery<any[]>({
    queryKey: ['alerts', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/alerts`).then((r) => r.data),
    enabled: !!user,
    refetchInterval: 60000,
  });

  const { data: tokenData } = useQuery({
    queryKey: ['tokens', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/tokens`).then((r) => r.data),
    enabled: !!user,
  });

  const computeScore = useMutation({
    mutationFn: () => api.post(`/users/${user!.id}/health-score/compute`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['health-score'] }),
  });

  const markAllRead = useMutation({
    mutationFn: () => api.patch(`/users/${user!.id}/alerts/read-all`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['alerts'] }),
  });

  const score = scoreData?.score ?? null;
  const scoreStatus = scoreData?.status ?? null;
  const unreadAlerts = alerts.filter((a: any) => !a.isRead);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text)]">
          {t('greeting', { time: getGreeting(), name: user?.fullName?.split(' ')[0] ?? user?.username })}
        </h1>
        <p className="text-sm text-[var(--text-2)]">{t('subtitle')}</p>
      </div>

      {/* Health Score + Quick Stats Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Health Score */}
        <Card>
          <CardHeader>
            <CardTitle>{t('healthScore.title')}</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => computeScore.mutate()} disabled={computeScore.isPending}>
              <RefreshCw size={14} className={computeScore.isPending ? 'animate-spin' : ''} />
            </Button>
          </CardHeader>
          <CardContent>
            {score !== null ? (
              <div className="flex flex-col items-center gap-3 py-2">
                <div className="relative flex h-28 w-28 items-center justify-center">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="var(--brand)" strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - score / 100)}`}
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[var(--text)]">{score}</div>
                    <div className="text-xs text-[var(--text-3)]">Score</div>
                  </div>
                </div>
                {scoreStatus && <Badge variant={STATUS_VARIANT[scoreStatus] ?? 'muted'}>{scoreStatus}</Badge>}
              </div>
            ) : (
              <p className="py-6 text-center text-xs text-[var(--text-3)]">{t('healthScore.noData')}</p>
            )}
          </CardContent>
        </Card>

        {/* Vital Signs Quick Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Heart size={13} className="text-[var(--danger)]" />{t('quickStats.vitals')}</CardTitle>
          </CardHeader>
          <CardContent>
            {vitals.length === 0 ? (
              <p className="py-4 text-center text-xs text-[var(--text-3)]">{t('vitals.noData')}</p>
            ) : (
              <div className="flex flex-col gap-3">
                {vitals.slice(0, 4).map((v: any) => (
                  <div key={v.id} className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-2)]">{String(t(`vitals.${v.type}`, v.type.replace('_', ' ')))}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--text)]">{v.value}</span>
                      <Badge variant={STATUS_VARIANT[v.status] ?? 'muted'} className="text-[10px]">{v.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity + Connection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Activity size={13} className="text-[var(--info)]" />{t('quickStats.activity')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-[var(--text-2)]"><Footprints size={14} />{t('quickStats.steps')}</div>
                <span className="text-sm font-semibold text-[var(--text)]">--</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-[var(--text-2)]"><Flame size={14} />{t('quickStats.calories')}</div>
                <span className="text-sm font-semibold text-[var(--text)]">--</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-[var(--success)] animate-pulse" />
                <span className="text-xs text-[var(--text-3)]">{t('quickStats.connected')}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Latest Vitals Full Grid */}
      {vitals.length > 0 && (
        <Card>
          <CardHeader><CardTitle>{t('vitals.title')}</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {vitals.map((v: any) => {
                const Icon = VITAL_ICONS[v.type] ?? Activity;
                return (
                  <div key={v.id} className="flex items-center gap-3 rounded-xl bg-[var(--bg-3)] px-3 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand)]/10">
                      <Icon size={16} className="text-[var(--brand)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[var(--text-2)] truncate">{String(t(`vitals.${v.type}`, v.type.replace('_', ' ')))}</p>
                      <p className="text-sm font-semibold text-[var(--text)]">{v.value}</p>
                    </div>
                    <Badge variant={STATUS_VARIANT[v.status] ?? 'muted'}>{v.status}</Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={13} />{t('alerts.title')}
            {unreadAlerts.length > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--danger)] px-1.5 text-[10px] font-bold text-white">{unreadAlerts.length}</span>
            )}
          </CardTitle>
          {unreadAlerts.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => markAllRead.mutate()}>{t('alerts.markAllRead')}</Button>
          )}
        </CardHeader>
        <CardContent>
          {alerts.length === 0 ? (
            <p className="py-4 text-center text-xs text-[var(--text-3)]">{t('alerts.empty')}</p>
          ) : (
            <div className="flex flex-col gap-3">
              {alerts.slice(0, 8).map((a: any) => (
                <div key={a.id} className={`rounded-xl border-l-4 px-4 py-3 ${ALERT_BG[a.type] ?? 'bg-[var(--bg-3)]'}`}>
                  <div className="flex items-start gap-3">
                    <Zap size={15} className={`mt-0.5 ${ALERT_ICON_COLOR[a.type] ?? 'text-[var(--text-3)]'}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[var(--text)]">{a.title}</p>
                      <p className="text-xs text-[var(--text-2)] mt-0.5">{a.description}</p>
                      {(a.type === 'danger' || a.type === 'warning') && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          <Button variant="default" size="sm" className="h-7 text-xs bg-[var(--success)] hover:bg-[var(--success)]/90">
                            <Video size={12} className="mr-1" />{t('alerts.telemedicine')}
                          </Button>
                          <Button variant="danger" size="sm" className="h-7 text-xs">
                            <Calendar size={12} className="mr-1" />{t('alerts.scheduleExam')}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions + Token Balance */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>{t('quickActions.title')}</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm"><Calendar size={14} className="mr-1.5" />{t('quickActions.checkup')}</Button>
              <Button variant="outline" size="sm"><TrendingUp size={14} className="mr-1.5" />{t('quickActions.history')}</Button>
              <Button variant="outline" size="sm"><Activity size={14} className="mr-1.5" />{t('quickActions.report')}</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>{t('tokens.title')}</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--warning)]/10">
                <Zap size={22} className="text-[var(--warning)]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text)]">{tokenData?.balance ?? 0} <span className="text-sm font-normal text-[var(--text-3)]">$AVZO</span></p>
                <p className="text-xs text-[var(--text-2)]">{t('tokens.balance')}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
