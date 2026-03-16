import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  User, Ruler, Heart, Target, Shield, Activity, Utensils, Moon, ArrowRight, ArrowLeft, Check,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const GOALS = [
  { key: 'monitor_vitals', icon: Activity },
  { key: 'lose_weight', icon: Target },
  { key: 'eat_better', icon: Utensils },
  { key: 'sleep_better', icon: Moon },
  { key: 'reduce_stress', icon: Heart },
  { key: 'preventive_care', icon: Shield },
];

const STEPS = 4;

export function OnboardingPage() {
  const { t } = useTranslation('onboarding');
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '', birthDate: '', gender: '',
    height: '', weight: '', bloodType: '',
    conditions: [] as string[], medications: [] as string[], allergies: [] as string[],
    healthGoals: [] as string[], lgpdConsent: false,
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const toggleGoal = (g: string) =>
    setForm((p) => ({ ...p, healthGoals: p.healthGoals.includes(g) ? p.healthGoals.filter((x) => x !== g) : [...p.healthGoals, g] }));

  const canNext = () => {
    switch (step) {
      case 1: return form.fullName.length >= 2;
      case 2: return form.height && form.weight;
      case 3: return form.healthGoals.length > 0;
      case 4: return form.lgpdConsent;
      default: return true;
    }
  };

  async function handleSubmit() {
    setLoading(true);
    try {
      await api.post('/auth/onboarding', {
        fullName: form.fullName,
        birthDate: form.birthDate || undefined,
        gender: form.gender || undefined,
        height: +form.height || undefined,
        weight: +form.weight || undefined,
        bloodType: form.bloodType || undefined,
        conditions: form.conditions,
        medications: form.medications,
        allergies: form.allergies,
        healthGoals: form.healthGoals,
        lgpdConsent: form.lgpdConsent,
      });
      updateUser({ onboardingCompleted: true });
      navigate('/dashboard');
    } catch {
      // stay on page
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Progress */}
        <div className="mb-6 flex items-center gap-2">
          {Array.from({ length: STEPS }).map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i < step ? 'bg-[var(--brand)]' : 'bg-[var(--border)]'}`} />
          ))}
        </div>
        <p className="mb-2 text-xs text-[var(--text-3)] text-center">{t('step', { current: step, total: STEPS })}</p>

        <Card>
          <CardContent className="pt-6">
            {/* Step 1: Name & Birth */}
            {step === 1 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-center gap-2 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand)]/10">
                    <User size={24} className="text-[var(--brand)]" />
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text)]">{t('step1.title')}</h2>
                  <p className="text-sm text-[var(--text-2)] text-center">{t('step1.subtitle')}</p>
                </div>
                <Input label={t('fullName')} value={form.fullName} onChange={set('fullName')} required />
                <Input label={t('birthDate')} type="date" value={form.birthDate} onChange={set('birthDate')} />
                <div>
                  <label className="text-xs font-medium text-[var(--text-2)] mb-1 block">{t('gender')}</label>
                  <select value={form.gender} onChange={set('gender')}
                    className="h-10 w-full rounded-xl bg-[var(--bg-3)] px-3 text-sm text-[var(--text)] border border-[var(--border)] outline-none">
                    <option value="">{t('selectGender')}</option>
                    <option value="male">{t('male')}</option>
                    <option value="female">{t('female')}</option>
                    <option value="other">{t('other')}</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Biometrics */}
            {step === 2 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-center gap-2 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--success)]/10">
                    <Ruler size={24} className="text-[var(--success)]" />
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text)]">{t('step2.title')}</h2>
                  <p className="text-sm text-[var(--text-2)] text-center">{t('step2.subtitle')}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input label={`${t('height')} (cm)`} type="number" value={form.height} onChange={set('height')} placeholder="170" />
                  <Input label={`${t('weight')} (kg)`} type="number" value={form.weight} onChange={set('weight')} placeholder="70" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[var(--text-2)] mb-1 block">{t('bloodType')}</label>
                  <select value={form.bloodType} onChange={set('bloodType')}
                    className="h-10 w-full rounded-xl bg-[var(--bg-3)] px-3 text-sm text-[var(--text)] border border-[var(--border)] outline-none">
                    <option value="">{t('selectBloodType')}</option>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bt) => <option key={bt} value={bt}>{bt}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Goals */}
            {step === 3 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-center gap-2 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--warning)]/10">
                    <Target size={24} className="text-[var(--warning)]" />
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text)]">{t('step3.title')}</h2>
                  <p className="text-sm text-[var(--text-2)] text-center">{t('step3.subtitle')}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {GOALS.map(({ key, icon: Icon }) => {
                    const active = form.healthGoals.includes(key);
                    return (
                      <button key={key} onClick={() => toggleGoal(key)}
                        className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-sm transition-all ${active ? 'border-[var(--brand)] bg-[var(--brand)]/5 text-[var(--brand)] font-medium' : 'border-[var(--border)] text-[var(--text-2)] hover:border-[var(--brand)]/30'}`}>
                        <Icon size={16} />
                        {String(t(`goals.${key}`))}
                        {active && <Check size={14} className="ml-auto" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Consent */}
            {step === 4 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-center gap-2 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--info)]/10">
                    <Shield size={24} className="text-[var(--info)]" />
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text)]">{t('step4.title')}</h2>
                  <p className="text-sm text-[var(--text-2)] text-center">{t('step4.subtitle')}</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-3)] p-4 text-xs text-[var(--text-2)] leading-relaxed">
                  {t('step4.lgpdText')}
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.lgpdConsent} onChange={(e) => setForm((p) => ({ ...p, lgpdConsent: e.target.checked }))}
                    className="h-4 w-4 rounded border-[var(--border)] accent-[var(--brand)]" />
                  <span className="text-sm text-[var(--text)]">{t('step4.agreeConsent')}</span>
                </label>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-6 flex items-center justify-between">
              {step > 1 ? (
                <Button variant="ghost" size="sm" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft size={14} className="mr-1" />{t('back')}
                </Button>
              ) : <div />}

              {step < STEPS ? (
                <Button size="sm" onClick={() => setStep((s) => s + 1)} disabled={!canNext()}>
                  {t('next')} <ArrowRight size={14} className="ml-1" />
                </Button>
              ) : (
                <Button size="sm" onClick={handleSubmit} disabled={!canNext() || loading}>
                  {loading ? '...' : t('complete')} <Check size={14} className="ml-1" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
