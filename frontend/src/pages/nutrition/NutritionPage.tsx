import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Utensils, Plus, Coffee, Sun, Moon as MoonIcon, Cookie, Flame,
  Beef, Wheat, Droplets,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const MEAL_ICONS: Record<string, React.ElementType> = {
  breakfast: Coffee, lunch: Sun, dinner: MoonIcon, snack: Cookie,
};
const MEAL_COLORS: Record<string, string> = {
  breakfast: '#F59E0B', lunch: '#22D3A0', dinner: '#6C63FF', snack: '#F43F5E',
};

export function NutritionPage() {
  const { t } = useTranslation('nutrition');
  const { user } = useAuth();
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ mealType: 'breakfast', description: '', calories: '', proteins: '', carbs: '', fats: '' });

  const { data: meals = [] } = useQuery<any[]>({
    queryKey: ['meals', user?.id],
    queryFn: () => api.get(`/users/${user!.id}/meals`).then((r) => r.data).catch(() => []),
    enabled: !!user,
  });

  const addMeal = useMutation({
    mutationFn: (data: any) => api.post(`/users/${user!.id}/meals`, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['meals'] }); setShowAdd(false); setForm({ mealType: 'breakfast', description: '', calories: '', proteins: '', carbs: '', fats: '' }); },
  });

  const todayMeals = meals.filter((m: any) => {
    const d = new Date(m.timestamp); const n = new Date();
    return d.toDateString() === n.toDateString();
  });

  const totals = todayMeals.reduce((a: any, m: any) => ({
    calories: a.calories + (m.calories ?? 0), proteins: a.proteins + (m.proteins ?? 0),
    carbs: a.carbs + (m.carbs ?? 0), fats: a.fats + (m.fats ?? 0),
  }), { calories: 0, proteins: 0, carbs: 0, fats: 0 });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2"><Utensils size={22} className="text-[var(--success)]" />{t('title')}</h1>
          <p className="text-sm text-[var(--text-2)]">{t('subtitle')}</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(!showAdd)}><Plus size={14} className="mr-1" />{t('addMeal')}</Button>
      </div>

      {/* Add Meal Form */}
      {showAdd && (
        <Card>
          <CardContent className="pt-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="text-xs font-medium text-[var(--text-2)] mb-1 block">{t('mealType')}</label>
                <select value={form.mealType} onChange={set('mealType')}
                  className="h-10 w-full rounded-xl bg-[var(--bg-3)] px-3 text-sm text-[var(--text)] border border-[var(--border)] outline-none">
                  {['breakfast', 'lunch', 'dinner', 'snack'].map((tp) => <option key={tp} value={tp}>{String(t(`types.${tp}`, tp))}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2"><Input label={t('description')} value={form.description} onChange={set('description')} placeholder={String(t('descPlaceholder'))} /></div>
              <Input label={`${t('calories')} (kcal)`} type="number" value={form.calories} onChange={set('calories')} />
              <Input label={`${t('proteins')} (g)`} type="number" value={form.proteins} onChange={set('proteins')} />
              <Input label={`${t('carbs')} (g)`} type="number" value={form.carbs} onChange={set('carbs')} />
              <Input label={`${t('fats')} (g)`} type="number" value={form.fats} onChange={set('fats')} />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>{t('cancel')}</Button>
              <Button size="sm" onClick={() => addMeal.mutate({ ...form, calories: +form.calories || null, proteins: +form.proteins || null, carbs: +form.carbs || null, fats: +form.fats || null })} disabled={!form.description || addMeal.isPending}>
                {addMeal.isPending ? '...' : t('save')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Daily Summary */}
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { label: t('calories'), val: Math.round(totals.calories), unit: 'kcal', icon: Flame, color: '#F59E0B' },
          { label: t('proteins'), val: Math.round(totals.proteins), unit: 'g', icon: Beef, color: '#F43F5E' },
          { label: t('carbs'),    val: Math.round(totals.carbs),    unit: 'g', icon: Wheat, color: '#6C63FF' },
          { label: t('fats'),     val: Math.round(totals.fats),     unit: 'g', icon: Droplets, color: '#22D3A0' },
        ].map(({ label, val, unit, icon: Icon, color }) => (
          <Card key={label}>
            <CardContent className="pt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: color + '15' }}>
                <Icon size={18} style={{ color }} />
              </div>
              <div>
                <p className="text-xs text-[var(--text-2)]">{label}</p>
                <p className="text-lg font-bold text-[var(--text)]">{val} <span className="text-xs font-normal text-[var(--text-3)]">{unit}</span></p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Today's Meals */}
      <Card>
        <CardHeader><CardTitle>{t('todaysMeals')} ({todayMeals.length})</CardTitle></CardHeader>
        <CardContent>
          {todayMeals.length === 0 ? (
            <p className="py-6 text-center text-xs text-[var(--text-3)]">{t('noMeals')}</p>
          ) : (
            <div className="flex flex-col gap-3">
              {todayMeals.map((m: any) => {
                const Icon = MEAL_ICONS[m.mealType] ?? Utensils;
                const color = MEAL_COLORS[m.mealType] ?? '#6C63FF';
                return (
                  <div key={m.id} className="flex items-center gap-3 rounded-xl bg-[var(--bg-3)] px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: color + '15' }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--text)] truncate">{m.description}</p>
                      <p className="text-xs text-[var(--text-3)]">{String(t(`types.${m.mealType}`, m.mealType))} - {new Date(m.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[var(--text)]">{m.calories ?? '--'} kcal</p>
                      <p className="text-[10px] text-[var(--text-3)]">P:{m.proteins ?? 0}g C:{m.carbs ?? 0}g G:{m.fats ?? 0}g</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* All Meals History */}
      {meals.length > todayMeals.length && (
        <Card>
          <CardHeader><CardTitle>{t('mealHistory')}</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              {meals.filter((m: any) => !todayMeals.includes(m)).slice(0, 15).map((m: any) => {
                const Icon = MEAL_ICONS[m.mealType] ?? Utensils;
                return (
                  <div key={m.id} className="flex items-center justify-between rounded-xl bg-[var(--bg-3)] px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-[var(--text-3)]" />
                      <span className="text-sm text-[var(--text)]">{m.description}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[var(--text-3)]">{m.calories ?? '--'} kcal</span>
                      <span className="text-xs text-[var(--text-3)]">{new Date(m.timestamp).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
