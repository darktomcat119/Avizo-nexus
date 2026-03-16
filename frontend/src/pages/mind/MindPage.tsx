import { useState } from 'react';
import { useTranslation } from 'react-i18next';
// Charts and data fetching
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from 'recharts';
import {
  Brain, Smile, Heart, TrendingUp, Play, Pause, RotateCcw,
  Calendar, Timer, Lightbulb,
} from 'lucide-react';
// Future: import { useAuth } from '../../contexts/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

// Sample data (will be replaced with API data when backend modules are ready)
const moodData = [
  { date: '10/03', mood: 7, stress: 3, energy: 8 },
  { date: '11/03', mood: 6, stress: 5, energy: 6 },
  { date: '12/03', mood: 8, stress: 2, energy: 9 },
  { date: '13/03', mood: 7, stress: 4, energy: 7 },
  { date: '14/03', mood: 5, stress: 6, energy: 5 },
  { date: '15/03', mood: 8, stress: 3, energy: 8 },
  { date: '16/03', mood: 7, stress: 4, energy: 7 },
];

const meditationData = [
  { name: 'Breathing', minutes: 45, color: '#6C63FF' },
  { name: 'Mindfulness', minutes: 30, color: '#A78BFA' },
  { name: 'Sleep', minutes: 25, color: '#38BDF8' },
  { name: 'Anxiety', minutes: 15, color: '#22D3A0' },
];

const stressFactors = [
  { factor: 'Work', impact: 8, trend: 'up' },
  { factor: 'Family', impact: 4, trend: 'stable' },
  { factor: 'Health', impact: 3, trend: 'down' },
  { factor: 'Finances', impact: 6, trend: 'up' },
];

export function MindPage() {
  const { t } = useTranslation('mind');
  const [isRunning, setIsRunning] = useState(false);
  const [timerMin, setTimerMin] = useState(5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
            <Brain size={22} className="text-[var(--brand)]" />{t('title')}
          </h1>
          <p className="text-sm text-[var(--text-2)]">{t('subtitle')}</p>
        </div>
        <Button size="sm"><Calendar size={14} className="mr-1.5" />{t('scheduleSession')}</Button>
      </div>

      {/* Current State Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t('currentMood'), value: t('moodGood'), sub: '7/10', icon: Smile, color: '#22D3A0', bg: '#22D3A015' },
          { label: t('stressLevel'), value: t('stressLow'), sub: '4/10', icon: Heart, color: '#F43F5E', bg: '#F43F5E15' },
          { label: t('energy'), value: t('energyHigh'), sub: '7/10', icon: TrendingUp, color: '#6C63FF', bg: '#6C63FF15' },
          { label: t('todayMeditation'), value: '15 min', sub: t('completed'), icon: Timer, color: '#38BDF8', bg: '#38BDF815' },
        ].map(({ label, value, sub, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: bg }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-2)]">{label}</p>
                  <p className="text-base font-bold text-[var(--text)]">{value}</p>
                  <p className="text-xs text-[var(--text-3)]">{sub}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Mood Chart */}
        <Card>
          <CardHeader><CardTitle>{t('moodTracking')}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moodData}>
                  <defs>
                    <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6C63FF" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#6C63FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#F43F5E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                  <YAxis domain={[0, 10]} tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="mood" stroke="#6C63FF" strokeWidth={2} fill="url(#moodGrad)" name={String(t('mood'))} />
                  <Area type="monotone" dataKey="stress" stroke="#F43F5E" strokeWidth={2} fill="url(#stressGrad)" name={String(t('stress'))} />
                  <Area type="monotone" dataKey="energy" stroke="#22D3A0" strokeWidth={2} fill="none" name={String(t('energy'))} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Meditation Pie */}
        <Card>
          <CardHeader><CardTitle>{t('meditationSessions')}</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={meditationData} dataKey="minutes" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={70} strokeWidth={0}>
                      {meditationData.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-2">
                {meditationData.map((d) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="text-xs text-[var(--text-2)]">{d.name}</span>
                    <span className="text-xs font-semibold text-[var(--text)] ml-auto">{d.minutes} min</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Meditation Timer */}
      <Card>
        <CardHeader><CardTitle>{t('meditationTimer')}</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="flex gap-2">
              {[5, 10, 15, 20].map((m) => (
                <button key={m} onClick={() => setTimerMin(m)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${timerMin === m ? 'bg-[var(--brand)] text-white' : 'bg-[var(--bg-3)] text-[var(--text-2)] hover:bg-[var(--surface)]'}`}>
                  {m} min
                </button>
              ))}
            </div>
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border)" strokeWidth="4" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--brand)" strokeWidth="4" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`} strokeDashoffset={isRunning ? '0' : `${2 * Math.PI * 42}`}
                  className="transition-all duration-1000" />
              </svg>
              <span className="text-2xl font-bold text-[var(--text)]">{timerMin}:00</span>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setIsRunning(!isRunning)} size="sm" className="gap-1.5">
                {isRunning ? <><Pause size={14} />{t('pause')}</> : <><Play size={14} />{t('start')}</>}
              </Button>
              <Button variant="outline" size="sm" onClick={() => { setIsRunning(false); }}><RotateCcw size={14} /></Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stress Factors */}
      <Card>
        <CardHeader><CardTitle>{t('stressFactors')}</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {stressFactors.map((f) => (
              <div key={f.factor} className="flex items-center gap-3">
                <span className="w-20 text-sm text-[var(--text-2)]">{f.factor}</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--bg-3)] overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${f.impact * 10}%`, background: f.impact >= 7 ? 'var(--danger)' : f.impact >= 5 ? 'var(--warning)' : 'var(--success)' }} />
                </div>
                <span className="text-xs font-medium text-[var(--text)]">{f.impact}/10</span>
                <span className={`text-xs ${f.trend === 'up' ? 'text-[var(--danger)]' : f.trend === 'down' ? 'text-[var(--success)]' : 'text-[var(--text-3)]'}`}>
                  {f.trend === 'up' ? '↑' : f.trend === 'down' ? '↓' : '→'}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t('guidedBreathing'), icon: Lightbulb, color: '#6C63FF' },
          { label: t('moodDiary'), icon: Smile, color: '#22D3A0' },
          { label: t('sleepSounds'), icon: Brain, color: '#38BDF8' },
          { label: t('dailyGratitude'), icon: Heart, color: '#F43F5E' },
        ].map(({ label, icon: Icon, color }) => (
          <button key={label} className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-all hover:border-[var(--brand)]/30 hover:shadow-card">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: color + '15' }}>
              <Icon size={16} style={{ color }} />
            </div>
            <span className="text-sm font-medium text-[var(--text)]">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
