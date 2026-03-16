import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  User, Mail, Phone, Calendar, Ruler, Weight, Droplets, Shield,
  Bell, Lock, HelpCircle, LogOut, Languages, Edit3, Save,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';

export function ProfilePage() {
  const { t, i18n } = useTranslation('profile');
  const { user, logout, updateUser } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ fullName: '', phone: '', height: '', weight: '' });

  const { data: tokenData } = useQuery({
    queryKey: ['tokens', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/tokens`).then((r) => r.data),
    enabled: !!user,
  });

  const { data: profile } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: () => api.get(`/users/${user!.id}`).then((r) => r.data),
    enabled: !!user,
    onSuccess: (d: any) => setForm({ fullName: d.fullName ?? '', phone: d.phone ?? '', height: String(d.height ?? ''), weight: String(d.weight ?? '') }),
  } as any);

  const updateProfile = useMutation({
    mutationFn: (data: any) => api.patch(`/users/${user!.id}`, data),
    onSuccess: (r) => { qc.invalidateQueries({ queryKey: ['profile'] }); setEditing(false); updateUser(r.data); },
  });

  const p: any = profile ?? user;
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[var(--text)]">{t('title')}</h1>

      {/* User Card */}
      <Card>
        <CardContent className="pt-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)]/10 text-2xl font-bold text-[var(--brand)]">
              {(p?.fullName ?? p?.username ?? '?')[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-[var(--text)]">{p?.fullName ?? p?.username}</h2>
              <p className="text-sm text-[var(--text-2)]">{p?.email}</p>
              <Badge variant="brand" className="mt-1">{t('activeUser')}</Badge>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setEditing(!editing)}>
              <Edit3 size={16} />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-5 text-center">
            <p className="text-2xl font-bold text-[var(--warning)]">{tokenData?.balance ?? 0}</p>
            <p className="text-xs text-[var(--text-2)]">$AVZO Tokens</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5 text-center">
            <p className="text-2xl font-bold text-[var(--brand)]">{p?.imc ? Math.round(p.imc * 10) / 10 : '--'}</p>
            <p className="text-xs text-[var(--text-2)]">IMC</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5 text-center">
            <p className="text-2xl font-bold text-[var(--success)]">{p?.bloodType ?? '--'}</p>
            <p className="text-xs text-[var(--text-2)]">{t('bloodType')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Personal Info / Edit Form */}
      <Card>
        <CardHeader>
          <CardTitle>{t('personalInfo')}</CardTitle>
          {editing && (
            <Button size="sm" onClick={() => updateProfile.mutate({ fullName: form.fullName, phone: form.phone, height: +form.height || undefined, weight: +form.weight || undefined })} disabled={updateProfile.isPending}>
              <Save size={14} className="mr-1" />{updateProfile.isPending ? '...' : t('save')}
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {editing ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label={t('fullName')} value={form.fullName} onChange={set('fullName')} />
              <Input label={t('phone')} value={form.phone} onChange={set('phone')} />
              <Input label={`${t('height')} (cm)`} type="number" value={form.height} onChange={set('height')} />
              <Input label={`${t('weight')} (kg)`} type="number" value={form.weight} onChange={set('weight')} />
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: User, label: t('fullName'), value: p?.fullName ?? '--' },
                { icon: Mail, label: t('email'), value: p?.email ?? '--' },
                { icon: Phone, label: t('phone'), value: p?.phone ?? '--' },
                { icon: Calendar, label: t('birthDate'), value: p?.birthDate ? new Date(p.birthDate).toLocaleDateString('pt-BR') : '--' },
                { icon: Ruler, label: t('height'), value: p?.height ? `${p.height} cm` : '--' },
                { icon: Weight, label: t('weight'), value: p?.weight ? `${p.weight} kg` : '--' },
                { icon: Droplets, label: t('bloodType'), value: p?.bloodType ?? '--' },
                { icon: Shield, label: t('gender'), value: p?.gender ?? '--' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 rounded-xl bg-[var(--bg-3)] px-3 py-2.5">
                  <Icon size={14} className="text-[var(--text-3)]" />
                  <div>
                    <p className="text-xs text-[var(--text-3)]">{label}</p>
                    <p className="text-sm text-[var(--text)]">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Health Info */}
      {(p?.conditions?.length > 0 || p?.medications?.length > 0 || p?.allergies?.length > 0) && (
        <Card>
          <CardHeader><CardTitle>{t('healthInfo')}</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {p?.conditions?.length > 0 && (
                <div><p className="text-xs font-medium text-[var(--text-2)] mb-1">{t('conditions')}</p>
                  <div className="flex flex-wrap gap-1.5">{p.conditions.map((c: string) => <Badge key={c} variant="muted">{c}</Badge>)}</div></div>
              )}
              {p?.medications?.length > 0 && (
                <div><p className="text-xs font-medium text-[var(--text-2)] mb-1">{t('medications')}</p>
                  <div className="flex flex-wrap gap-1.5">{p.medications.map((m: string) => <Badge key={m} variant="info">{m}</Badge>)}</div></div>
              )}
              {p?.allergies?.length > 0 && (
                <div><p className="text-xs font-medium text-[var(--text-2)] mb-1">{t('allergies')}</p>
                  <div className="flex flex-wrap gap-1.5">{p.allergies.map((a: string) => <Badge key={a} variant="warning">{a}</Badge>)}</div></div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings */}
      <Card>
        <CardHeader><CardTitle>{t('settings')}</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1">
            {[
              { icon: Bell, label: t('notifications') },
              { icon: Lock, label: t('privacy') },
              { icon: Languages, label: t('language'), action: () => i18n.changeLanguage(i18n.language === 'pt-BR' ? 'en' : 'pt-BR') },
              { icon: HelpCircle, label: t('help') },
            ].map(({ icon: Icon, label, action }) => (
              <button key={label} onClick={action}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm text-[var(--text)] transition-colors hover:bg-[var(--surface)]">
                <Icon size={16} className="text-[var(--text-3)]" />{label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Button variant="danger" size="lg" className="w-full" onClick={logout}>
        <LogOut size={16} className="mr-1.5" />{t('logout')}
      </Button>
    </div>
  );
}
