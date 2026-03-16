import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import {
  Activity, Heart, Droplets, Thermometer, Plus, Trash2, TrendingUp,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';

const VITAL_META: Record<string, { icon: React.ElementType; unit: string; color: string }> = {
  heart_rate:       { icon: Heart,        unit: 'bpm',  color: '#F43F5E' },
  blood_pressure:   { icon: Activity,     unit: 'mmHg', color: '#6C63FF' },
  oxygen:           { icon: Droplets,     unit: '%',    color: '#38BDF8' },
  temperature:      { icon: Thermometer,  unit: '°C',   color: '#F59E0B' },
  glucose:          { icon: TrendingUp,   unit: 'mg/dL',color: '#22D3A0' },
  respiratory_rate: { icon: Activity,     unit: 'rpm',  color: '#A78BFA' },
};

const STATUS_V: Record<string, 'normal' | 'warning' | 'critical' | 'muted'> = {
  normal: 'normal', warning: 'warning', critical: 'critical',
};

const TYPES = ['heart_rate', 'blood_pressure', 'oxygen', 'temperature', 'glucose', 'respiratory_rate'] as const;

export function VitalsPage() {
  const { t } = useTranslation('vitals');
  const { user } = useAuth();
  const qc = useQueryClient();
  const [selType, setSelType] = useState<string>('heart_rate');
  const [showAdd, setShowAdd] = useState(false);
  const [newValue, setNewValue] = useState('');
  const [newType, setNewType] = useState<string>('heart_rate');

  const { data: latest = [] } = useQuery<any[]>({
    queryKey: ['vitals-latest', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/vitals/latest`).then((r) => r.data),
    enabled: !!user,
  });

  const { data: history = [] } = useQuery<any[]>({
    queryKey: ['vitals-history', user?.id, selType],
    queryFn: () => api.get(`/users/${user!.id}/vitals`, { params: { type: selType, limit: 30 } }).then((r) => r.data),
    enabled: !!user,
  });

  const addVital = useMutation({
    mutationFn: (data: { type: string; value: string }) => api.post(`/users/${user!.id}/vitals`, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['vitals'] }); setShowAdd(false); setNewValue(''); },
  });

  const deleteVital = useMutation({
    mutationFn: (id: number) => api.delete(`/users/${user!.id}/vitals/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vitals'] }),
  });

  const chartData = [...history].reverse().map((v: any) => ({
    time: new Date(v.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    value: parseFloat(v.value),
  }));

  const meta = VITAL_META[selType] ?? VITAL_META.heart_rate;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">{t('title')}</h1>
          <p className="text-sm text-[var(--text-2)]">{t('subtitle')}</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus size={14} className="mr-1" />{t('add')}
        </Button>
      </div>

      {/* Add Vital Form */}
      {showAdd && (
        <Card>
          <CardContent className="pt-5">
            <div className="flex flex-wrap items-end gap-3">
              <div className="flex-1 min-w-[140px]">
                <label className="text-xs font-medium text-[var(--text-2)] mb-1 block">{t('type')}</label>
                <select value={newType} onChange={(e) => setNewType(e.target.value)}
                  className="h-10 w-full rounded-xl bg-[var(--bg-3)] px-3 text-sm text-[var(--text)] border border-[var(--border)] outline-none">
                  {TYPES.map((tp) => <option key={tp} value={tp}>{String(t(`types.${tp}`, tp))}</option>)}
                </select>
              </div>
              <div className="w-32">
                <Input label={t('value')} value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="120/80" />
              </div>
              <Button onClick={() => addVital.mutate({ type: newType, value: newValue })} disabled={!newValue || addVital.isPending}>
                {addVital.isPending ? '...' : t('save')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Latest Vitals Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TYPES.map((tp) => {
          const v = latest.find((v: any) => v.type === tp);
          const m = VITAL_META[tp];
          const Icon = m.icon;
          return (
            <button key={tp} onClick={() => setSelType(tp)}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${selType === tp ? 'border-[var(--brand)] bg-[var(--brand)]/5' : 'border-[var(--border)] bg-[var(--surface)]'}`}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: m.color + '15' }}>
                <Icon size={18} style={{ color: m.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[var(--text-2)]">{String(t(`types.${tp}`, tp))}</p>
                {v ? (
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[var(--text)]">{v.value}</span>
                    <span className="text-xs text-[var(--text-3)]">{m.unit}</span>
                    <Badge variant={STATUS_V[v.status] ?? 'muted'} className="text-[10px] ml-auto">{v.status}</Badge>
                  </div>
                ) : (
                  <span className="text-sm text-[var(--text-3)]">--</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>{String(t(`types.${selType}`, selType))} - {t('history')}</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-3)]">{t('noData')}</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="vitGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={meta.color} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={meta.color} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="time" tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="value" stroke={meta.color} strokeWidth={2} fill="url(#vitGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>

      {/* History List */}
      <Card>
        <CardHeader><CardTitle>{t('recentReadings')}</CardTitle></CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="py-4 text-center text-xs text-[var(--text-3)]">{t('noData')}</p>
          ) : (
            <div className="flex flex-col gap-2">
              {history.slice(0, 10).map((v: any) => (
                <div key={v.id} className="flex items-center justify-between rounded-xl bg-[var(--bg-3)] px-4 py-2.5">
                  <div>
                    <span className="text-sm font-medium text-[var(--text)]">{v.value} <span className="text-[var(--text-3)] text-xs">{meta.unit}</span></span>
                    <p className="text-xs text-[var(--text-3)]">{new Date(v.timestamp).toLocaleString('pt-BR')}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={STATUS_V[v.status] ?? 'muted'}>{v.status}</Badge>
                    <button onClick={() => deleteVital.mutate(v.id)} className="text-[var(--text-3)] hover:text-[var(--danger)] transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
