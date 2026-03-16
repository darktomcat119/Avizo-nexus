import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Stethoscope, Plus, Trash2, Mail, Award } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';

export function DoctorsPage() {
  const { t } = useTranslation('doctors');
  const { user } = useAuth();
  const qc = useQueryClient();
  const [showInvite, setShowInvite] = useState(false);
  const [email, setEmail] = useState('');

  const { data: doctors = [] } = useQuery<any[]>({
    queryKey: ['my-doctors', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/doctors`).then((r) => r.data),
    enabled: !!user,
  });

  const invite = useMutation({
    mutationFn: (email: string) => api.post(`/users/${user!.id}/doctors/invite`, { email }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-doctors'] }); setShowInvite(false); setEmail(''); },
  });

  const remove = useMutation({
    mutationFn: (doctorId: number) => api.delete(`/users/${user!.id}/doctors/${doctorId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['my-doctors'] }),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
            <Stethoscope size={22} className="text-[var(--brand)]" />{t('title')}
          </h1>
          <p className="text-sm text-[var(--text-2)]">{t('subtitle')}</p>
        </div>
        <Button size="sm" onClick={() => setShowInvite(!showInvite)}>
          <Plus size={14} className="mr-1" />{t('inviteDoctor')}
        </Button>
      </div>

      {/* Invite Form */}
      {showInvite && (
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <Input label={t('doctorEmail')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="doctor@email.com" />
              </div>
              <Button onClick={() => invite.mutate(email)} disabled={!email || invite.isPending}>
                {invite.isPending ? '...' : t('sendInvite')}
              </Button>
            </div>
            {invite.isError && (
              <p className="mt-2 text-xs text-[var(--danger)]">{(invite.error as any)?.response?.data?.message ?? t('inviteError')}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Doctor List */}
      {doctors.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand)]/10">
                <Stethoscope size={28} className="text-[var(--brand)]" />
              </div>
              <h3 className="text-base font-semibold text-[var(--text)]">{t('noDoctors')}</h3>
              <p className="text-sm text-[var(--text-2)] max-w-xs">{t('noDoctorsDesc')}</p>
              <Button size="sm" onClick={() => setShowInvite(true)}>
                <Plus size={14} className="mr-1" />{t('inviteDoctor')}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {doctors.map((dp: any) => {
            const doc = dp.doctor;
            return (
              <Card key={dp.id}>
                <CardContent className="pt-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)]/10 text-lg font-bold text-[var(--brand)]">
                      {doc.name[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-[var(--text)]">{doc.name}</h3>
                      {doc.specialty && <Badge variant="brand" className="mt-1">{doc.specialty}</Badge>}
                      <div className="mt-3 flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-xs text-[var(--text-2)]">
                          <Mail size={12} />{doc.email}
                        </div>
                        {doc.crm && (
                          <div className="flex items-center gap-2 text-xs text-[var(--text-2)]">
                            <Award size={12} />CRM: {doc.crm}
                          </div>
                        )}
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge variant="muted">{dp.relationshipType}</Badge>
                        <button onClick={() => remove.mutate(doc.id)} className="text-[var(--text-3)] hover:text-[var(--danger)] transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Info Section */}
      <Card>
        <CardContent className="pt-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--info)]/10">
              <Stethoscope size={16} className="text-[var(--info)]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text)]">{t('sharingInfo')}</h3>
              <p className="text-xs text-[var(--text-2)] mt-1 leading-relaxed">{t('sharingInfoDesc')}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
