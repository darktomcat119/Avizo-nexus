import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding...');

  // ── Badges ──
  const badges = [
    { title: 'First Steps', description: 'Registered your first vital sign', icon: 'activity', category: 'vitals' },
    { title: 'Consistent', description: '7 days logging vitals in a row', icon: 'trending-up', category: 'vitals' },
    { title: 'Health Warrior', description: 'Maintained health score above 80 for 30 days', icon: 'shield', category: 'general' },
    { title: 'Mindful', description: 'Completed 10 mindfulness exercises', icon: 'brain', category: 'mind' },
    { title: 'Nutrition Master', description: 'Logged meals for 14 consecutive days', icon: 'utensils', category: 'nutrition' },
    { title: 'Active Week', description: 'Reached step goal 7 days in a row', icon: 'footprints', category: 'move' },
    { title: 'Sleep Champion', description: 'Maintained good sleep score for 7 days', icon: 'moon', category: 'sleep' },
    { title: 'Community Star', description: 'Helped 5 community members', icon: 'star', category: 'general' },
  ];
  for (const b of badges) {
    await prisma.badge.upsert({ where: { id: badges.indexOf(b) + 1 }, create: b as any, update: {} });
  }
  console.log(`  ${badges.length} badges`);

  // ── Missions ──
  const missions = [
    { title: 'Daily Check-in', description: 'Log at least one vital sign today', icon: 'activity', category: 'vitals', targetValue: 1, reward: 5 },
    { title: 'Hydration Hero', description: 'Log 8 glasses of water today', icon: 'droplets', category: 'nutrition', targetValue: 8, reward: 10 },
    { title: 'Mindful Week', description: 'Complete 7 mindfulness exercises this week', icon: 'brain', category: 'mind', targetValue: 7, reward: 25 },
    { title: 'Step Master', description: 'Walk 10,000 steps today', icon: 'footprints', category: 'move', targetValue: 10000, reward: 15 },
    { title: 'Nutrition Tracker', description: 'Log all 3 meals for 5 days', icon: 'utensils', category: 'nutrition', targetValue: 15, reward: 20 },
  ];
  for (const m of missions) {
    await prisma.mission.upsert({ where: { id: missions.indexOf(m) + 1 }, create: m as any, update: {} });
  }
  console.log(`  ${missions.length} missions`);

  // ── Mindfulness Exercises ──
  const exercises = [
    { title: 'Box Breathing', description: 'Breathe in 4s, hold 4s, out 4s, hold 4s', durationMinutes: 5, icon: 'wind', type: 'breathing', category: 'relaxamento' },
    { title: '4-7-8 Breathing', description: 'Inhale 4s, hold 7s, exhale 8s', durationMinutes: 5, icon: 'wind', type: 'breathing', category: 'ansiedade' },
    { title: 'Body Scan', description: 'Progressively relax each muscle group from toes to head', durationMinutes: 15, icon: 'body', type: 'body_scan', category: 'relaxamento' },
    { title: 'Morning Meditation', description: 'Start your day with 10 minutes of focused awareness', durationMinutes: 10, icon: 'sun', type: 'meditation', category: 'foco' },
    { title: 'Sleep Preparation', description: 'Gentle meditation to ease into restful sleep', durationMinutes: 15, icon: 'moon', type: 'meditation', category: 'sono' },
    { title: 'Stress Relief', description: 'Quick breathing exercise to reduce acute stress', durationMinutes: 5, icon: 'heart', type: 'breathing', category: 'ansiedade' },
    { title: 'Gratitude Practice', description: 'Reflect on 3 things you are grateful for today', durationMinutes: 5, icon: 'star', type: 'meditation', category: 'foco' },
    { title: 'Deep Relaxation', description: 'Full body scan with progressive muscle relaxation', durationMinutes: 20, icon: 'waves', type: 'body_scan', category: 'relaxamento' },
  ];
  for (const e of exercises) {
    await prisma.mindfulnessExercise.upsert({ where: { id: exercises.indexOf(e) + 1 }, create: e as any, update: {} });
  }
  console.log(`  ${exercises.length} exercises`);

  // ── Token Rewards ──
  const rewards = [
    { title: 'Consulta Nutricionista', description: 'Sessão de 30 minutos com nutricionista parceiro', category: 'Health', cost: 50, available: true },
    { title: 'Desconto Farmácia 10%', description: '10% de desconto em farmácias parceiras', category: 'Discount', cost: 30, available: true },
    { title: 'Sessão de Massagem', description: 'Massagem relaxante de 20 minutos', category: 'Wellness', cost: 75, available: true },
    { title: 'Kit Meditação Premium', description: 'Guia + acesso premium ao app de meditação por 1 mês', category: 'Mind', cost: 40, available: true },
    { title: 'Exame Laboratorial', description: 'Desconto de 20% em exames laboratoriais', category: 'Health', cost: 60, available: true },
  ];
  for (const r of rewards) {
    await prisma.tokenReward.upsert({ where: { id: rewards.indexOf(r) + 1 }, create: r, update: {} });
  }
  console.log(`  ${rewards.length} token rewards`);

  console.log('Seed complete!');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
