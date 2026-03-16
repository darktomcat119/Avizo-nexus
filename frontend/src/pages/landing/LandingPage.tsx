import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Activity, Brain, Shield, Heart, Zap, Gift, Stethoscope,
  ChevronRight, ArrowRight, Star, Globe, Smartphone,
  Sun, Moon, Utensils, Lock, TrendingUp,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

/* ── Helpers ── */
function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand)]/20 bg-[var(--brand)]/5 px-3 py-1 text-xs font-medium text-[var(--brand)]">
      {children}
    </span>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) {
  return (
    <div className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-md transition-all hover:border-[var(--brand)]/30 hover:shadow-glow/5">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 transition-colors group-hover:bg-[var(--brand)]/20">
        <Icon size={20} className="text-[var(--brand)]" strokeWidth={1.8} />
      </div>
      <h3 className="mb-2 text-base font-semibold text-[var(--text)]">{title}</h3>
      <p className="text-sm leading-relaxed text-[var(--text-2)]">{desc}</p>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-3xl font-bold text-[var(--brand)]">{value}</span>
      <span className="text-xs text-[var(--text-2)]">{label}</span>
    </div>
  );
}

function TestimonialCard({ name, role, text }: { name: string; role: string; text: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-md">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} size={14} className="fill-[var(--warning)] text-[var(--warning)]" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-[var(--text-2)] italic">"{text}"</p>
      <div className="mt-auto">
        <p className="text-sm font-semibold text-[var(--text)]">{name}</p>
        <p className="text-xs text-[var(--text-3)]">{role}</p>
      </div>
    </div>
  );
}

function StepCard({ step, title, desc }: { step: string; title: string; desc: string }) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)] text-lg font-bold text-white shadow-glow/30">
        {step}
      </div>
      <h3 className="mb-2 text-base font-semibold text-[var(--text)]">{title}</h3>
      <p className="text-sm text-[var(--text-2)]">{desc}</p>
    </div>
  );
}

/* ── Main Page ── */
export function LandingPage() {
  const { t, i18n } = useTranslation('landing');
  const { theme, toggle } = useTheme();
  const isEn = i18n.language === 'en';
  const toggleLang = () => i18n.changeLanguage(isEn ? 'pt-BR' : 'en');

  const features = [
    { icon: Activity,     title: t('features.vitals.title'),     desc: t('features.vitals.desc') },
    { icon: Heart,        title: t('features.score.title'),      desc: t('features.score.desc') },
    { icon: Zap,          title: t('features.alerts.title'),     desc: t('features.alerts.desc') },
    { icon: Brain,        title: t('features.mind.title'),       desc: t('features.mind.desc') },
    { icon: Utensils,     title: t('features.nutrition.title'),  desc: t('features.nutrition.desc') },
    { icon: Gift,         title: t('features.rewards.title'),    desc: t('features.rewards.desc') },
    { icon: TrendingUp,   title: t('features.predictive.title'), desc: t('features.predictive.desc') },
    { icon: Stethoscope,  title: t('features.doctors.title'),    desc: t('features.doctors.desc') },
    { icon: Shield,       title: t('features.privacy.title'),    desc: t('features.privacy.desc') },
  ];

  const steps = [
    { step: '1', title: t('howItWorks.step1.title'), desc: t('howItWorks.step1.desc') },
    { step: '2', title: t('howItWorks.step2.title'), desc: t('howItWorks.step2.desc') },
    { step: '3', title: t('howItWorks.step3.title'), desc: t('howItWorks.step3.desc') },
    { step: '4', title: t('howItWorks.step4.title'), desc: t('howItWorks.step4.desc') },
  ];

  const testimonials = [
    { name: t('testimonials.t1.name'), role: t('testimonials.t1.role'), text: t('testimonials.t1.text') },
    { name: t('testimonials.t2.name'), role: t('testimonials.t2.role'), text: t('testimonials.t2.text') },
    { name: t('testimonials.t3.name'), role: t('testimonials.t3.role'), text: t('testimonials.t3.text') },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] overflow-x-hidden">

      {/* ══════════ HEADER ══════════ */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <img
              src={theme === 'dark' ? '/assets/logo-dark.png' : '/assets/logo-light.png'}
              alt="Avizo Nexus"
              className="h-7 w-auto"
            />
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-[var(--text-2)] transition-colors hover:text-[var(--text)]">{t('nav.features')}</a>
            <a href="#how-it-works" className="text-sm text-[var(--text-2)] transition-colors hover:text-[var(--text)]">{t('nav.howItWorks')}</a>
            <a href="#testimonials" className="text-sm text-[var(--text-2)] transition-colors hover:text-[var(--text)]">{t('nav.testimonials')}</a>
            <a href="#pricing" className="text-sm text-[var(--text-2)] transition-colors hover:text-[var(--text)]">{t('nav.pricing')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggleLang} className="flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium text-[var(--text-2)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]" aria-label="Switch language">
              {isEn ? 'PT' : 'EN'}
            </button>
            <button onClick={toggle} className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-2)] transition-colors hover:bg-[var(--surface)]" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to="/login" className="hidden rounded-xl px-4 py-2 text-sm font-medium text-[var(--text-2)] transition-colors hover:text-[var(--text)] sm:inline-flex">
              {t('nav.login')}
            </Link>
            <Link to="/register" className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
              {t('nav.getStarted')} <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      {/* ══════════ HERO ══════════ */}
      <section className="relative flex min-h-[90vh] items-center justify-center pt-16">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[var(--brand)] opacity-[0.06] blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[var(--brand-2)] opacity-[0.04] blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <SectionTag>{t('hero.badge')}</SectionTag>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {t('hero.title1')}{' '}
                <span className="bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] bg-clip-text text-transparent">
                  {t('hero.titleHighlight')}
                </span>
                <br />{t('hero.title2')}
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-[var(--text-2)]">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-[var(--brand)] px-6 py-3.5 text-sm font-semibold text-white shadow-glow/20 transition-all hover:opacity-90 hover:shadow-glow/40">
                  {t('hero.cta')} <ArrowRight size={16} />
                </Link>
                <a href="#features" className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] px-6 py-3.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)]">
                  {t('hero.ctaSecondary')}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-xs text-[var(--text-3)]">
                  <Lock size={13} className="text-[var(--success)]" /> {t('hero.trust1')}
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-3)]">
                  <Globe size={13} className="text-[var(--info)]" /> {t('hero.trust2')}
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-3)]">
                  <Smartphone size={13} className="text-[var(--brand)]" /> {t('hero.trust3')}
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--brand)]/10 to-[var(--brand-2)]/5 blur-2xl" />
              <img
                src="/assets/hero-device.png"
                alt="Avizo Nexus Device"
                className="relative rounded-3xl border border-[var(--border)] shadow-glass"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ STATS BAR ══════════ */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-2)]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-around gap-8 px-6 py-10">
          <StatCard value={t('stats.vitals.value')} label={t('stats.vitals.label')} />
          <StatCard value={t('stats.alerts.value')} label={t('stats.alerts.label')} />
          <StatCard value={t('stats.users.value')}  label={t('stats.users.label')} />
          <StatCard value={t('stats.uptime.value')} label={t('stats.uptime.label')} />
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col items-center text-center">
            <SectionTag>{t('features.tag')}</SectionTag>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t('features.title')}</h2>
            <p className="mt-3 max-w-2xl text-[var(--text-2)]">{t('features.subtitle')}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => <FeatureCard key={i} {...f} />)}
          </div>
        </div>
      </section>

      {/* ══════════ DASHBOARD PREVIEW ══════════ */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-2)] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col items-center text-center">
            <SectionTag>{t('preview.tag')}</SectionTag>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t('preview.title')}</h2>
            <p className="mt-3 max-w-2xl text-[var(--text-2)]">{t('preview.subtitle')}</p>
          </div>
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--brand)]/5 to-transparent blur-xl" />
            <img
              src="/assets/dashboard-preview.png"
              alt="Dashboard Preview"
              className="relative rounded-2xl border border-[var(--border)] shadow-glass"
            />
          </div>
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section id="how-it-works" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col items-center text-center">
            <SectionTag>{t('howItWorks.tag')}</SectionTag>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t('howItWorks.title')}</h2>
            <p className="mt-3 max-w-2xl text-[var(--text-2)]">{t('howItWorks.subtitle')}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => <StepCard key={s.step} {...s} />)}
          </div>
        </div>
      </section>

      {/* ══════════ ECOSYSTEM ══════════ */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-2)] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionTag>{t('ecosystem.tag')}</SectionTag>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t('ecosystem.title')}</h2>
              <p className="mt-4 text-[var(--text-2)] leading-relaxed">{t('ecosystem.desc')}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {[t('ecosystem.item1'), t('ecosystem.item2'), t('ecosystem.item3'), t('ecosystem.item4')].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-[var(--text)]">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--success)]/10">
                      <ChevronRight size={12} className="text-[var(--success)]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--brand)]/5 to-transparent blur-xl" />
              <img
                src="/assets/ecosystem.png"
                alt="Ecosystem"
                className="relative rounded-2xl border border-[var(--border)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section id="testimonials" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col items-center text-center">
            <SectionTag>{t('testimonials.tag')}</SectionTag>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t('testimonials.title')}</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((tc, i) => <TestimonialCard key={i} {...tc} />)}
          </div>
        </div>
      </section>

      {/* ══════════ PRICING ══════════ */}
      <section id="pricing" className="border-y border-[var(--border)] bg-[var(--bg-2)] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col items-center text-center">
            <SectionTag>{t('pricing.tag')}</SectionTag>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t('pricing.title')}</h2>
            <p className="mt-3 max-w-2xl text-[var(--text-2)]">{t('pricing.subtitle')}</p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-3">
            {/* Free */}
            <div className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-md">
              <h3 className="text-lg font-bold text-[var(--text)]">{t('pricing.free.name')}</h3>
              <p className="mt-1 text-sm text-[var(--text-2)]">{t('pricing.free.desc')}</p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--text)]">{t('pricing.free.price')}</span>
                <span className="text-sm text-[var(--text-3)]"> /{t('pricing.period')}</span>
              </div>
              <ul className="mb-8 flex flex-col gap-2.5">
                {[t('pricing.free.f1'), t('pricing.free.f2'), t('pricing.free.f3')].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--text-2)]">
                    <ChevronRight size={12} className="text-[var(--success)]" />{f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="mt-auto inline-flex items-center justify-center rounded-xl border border-[var(--border)] py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)]">
                {t('pricing.free.cta')}
              </Link>
            </div>
            {/* Pro */}
            <div className="relative flex flex-col rounded-2xl border-2 border-[var(--brand)] bg-[var(--surface)] p-6 backdrop-blur-md shadow-glow/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--brand)] px-3 py-0.5 text-xs font-semibold text-white">{t('pricing.popular')}</div>
              <h3 className="text-lg font-bold text-[var(--text)]">{t('pricing.pro.name')}</h3>
              <p className="mt-1 text-sm text-[var(--text-2)]">{t('pricing.pro.desc')}</p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--brand)]">{t('pricing.pro.price')}</span>
                <span className="text-sm text-[var(--text-3)]"> /{t('pricing.period')}</span>
              </div>
              <ul className="mb-8 flex flex-col gap-2.5">
                {[t('pricing.pro.f1'), t('pricing.pro.f2'), t('pricing.pro.f3'), t('pricing.pro.f4')].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--text-2)]">
                    <ChevronRight size={12} className="text-[var(--brand)]" />{f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="mt-auto inline-flex items-center justify-center rounded-xl bg-[var(--brand)] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                {t('pricing.pro.cta')}
              </Link>
            </div>
            {/* Clinical */}
            <div className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-md">
              <h3 className="text-lg font-bold text-[var(--text)]">{t('pricing.clinical.name')}</h3>
              <p className="mt-1 text-sm text-[var(--text-2)]">{t('pricing.clinical.desc')}</p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--text)]">{t('pricing.clinical.price')}</span>
                <span className="text-sm text-[var(--text-3)]"> /{t('pricing.period')}</span>
              </div>
              <ul className="mb-8 flex flex-col gap-2.5">
                {[t('pricing.clinical.f1'), t('pricing.clinical.f2'), t('pricing.clinical.f3'), t('pricing.clinical.f4')].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--text-2)]">
                    <ChevronRight size={12} className="text-[var(--success)]" />{f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="mt-auto inline-flex items-center justify-center rounded-xl border border-[var(--border)] py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)]">
                {t('pricing.clinical.cta')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('cta.title')}</h2>
          <p className="mt-4 text-lg text-[var(--text-2)]">{t('cta.subtitle')}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-[var(--brand)] px-8 py-3.5 text-sm font-semibold text-white shadow-glow/20 transition-all hover:opacity-90 hover:shadow-glow/40">
              {t('cta.button')} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg-2)]">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-4">
              <img
                src={theme === 'dark' ? '/assets/logo-dark.png' : '/assets/logo-light.png'}
                alt="Avizo Nexus"
                className="h-6 w-auto self-start"
              />
              <p className="text-sm text-[var(--text-3)] leading-relaxed">{t('footer.desc')}</p>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-2)]">{t('footer.product')}</h4>
              <ul className="flex flex-col gap-2">
                <li><a href="#features" className="text-sm text-[var(--text-3)] hover:text-[var(--text)]">{t('nav.features')}</a></li>
                <li><a href="#pricing" className="text-sm text-[var(--text-3)] hover:text-[var(--text)]">{t('nav.pricing')}</a></li>
                <li><a href="#how-it-works" className="text-sm text-[var(--text-3)] hover:text-[var(--text)]">{t('nav.howItWorks')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-2)]">{t('footer.legal')}</h4>
              <ul className="flex flex-col gap-2">
                <li><a href="#" className="text-sm text-[var(--text-3)] hover:text-[var(--text)]">{t('footer.privacy')}</a></li>
                <li><a href="#" className="text-sm text-[var(--text-3)] hover:text-[var(--text)]">{t('footer.terms')}</a></li>
                <li><a href="#" className="text-sm text-[var(--text-3)] hover:text-[var(--text)]">LGPD</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-2)]">{t('footer.contact')}</h4>
              <ul className="flex flex-col gap-2">
                <li><span className="text-sm text-[var(--text-3)]">contato@avizo.health</span></li>
                <li><span className="text-sm text-[var(--text-3)]">Sao Paulo, Brasil</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
            <p className="text-xs text-[var(--text-3)]">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
            <div className="flex items-center gap-3">
              <button onClick={toggle} className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-3)] hover:bg-[var(--surface)] hover:text-[var(--text)]" aria-label="Toggle theme">
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
