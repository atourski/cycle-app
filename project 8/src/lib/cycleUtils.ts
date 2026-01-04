import type { CyclePhase, PhaseInfo } from './types';

export function getDayOfCycle(
  lastPeriodStart: Date,
  currentDate: Date,
  averageCycleLength: number = 28
): number {
  const daysSinceLastPeriod = Math.floor(
    (currentDate.getTime() - lastPeriodStart.getTime()) / (1000 * 60 * 60 * 24)
  );

  const dayInCycle = (daysSinceLastPeriod % averageCycleLength) + 1;
  return dayInCycle;
}

export function getCyclePhase(
  dayOfCycle: number,
  periodLength: number = 5
): CyclePhase {
  if (dayOfCycle <= periodLength) {
    return 'menstrual';
  } else if (dayOfCycle <= 13) {
    return 'follicular';
  } else if (dayOfCycle <= 17) {
    return 'ovulatory';
  } else {
    return 'luteal';
  }
}

export function getPhaseInfo(phase: CyclePhase, dayInPhase: number): PhaseInfo {
  const phaseData: Record<CyclePhase, Omit<PhaseInfo, 'phase' | 'dayInPhase'>> = {
    menstrual: {
      description: 'menstrual',
      whatIsHappening: 'Your estrogen and progesterone are at their lowest, allowing both brain hemispheres to communicate most effectively—ideal for reflection and decision-making.',
      whatYouMightNotice: 'Your energy is at its lowest. You may feel tired, experience cramps, or have lower stamina as your body sheds and renews. Introspection and sensitivity are natural—you may feel more vulnerable or emotional.',
      nutritionSupport: 'Protein-rich foods, healthy fats, iron-rich foods (leafy greens, red meat, lentils), and mineral-rich seaweed support your body during menstruation.',
      color: '#1a1a1a'
    },
    follicular: {
      description: 'follicular',
      whatIsHappening: 'Rising estrogen increases serotonin and dopamine production, naturally boosting mood, creativity, and mental clarity.',
      whatYouMightNotice: 'Your energy begins to rise and you feel renewed. You may notice clearer skin, increased vitality, and a sense of optimism. This is your most creative phase—you feel curious and open to new experiences.',
      nutritionSupport: 'Lighter meals, raw foods, fermented foods (kimchi, sauerkraut), and sprouted beans align with your rising energy.',
      color: '#2d2d2d'
    },
    ovulatory: {
      description: 'ovulatory',
      whatIsHappening: 'Peak estrogen and a surge in testosterone create maximum confidence and energy. This is your most magnetic phase.',
      whatYouMightNotice: 'You feel your most energetic, confident, and social. High stamina and strength make this ideal for important conversations, presentations, or connecting with others. You may feel especially attractive and articulate.',
      nutritionSupport: 'Fiber-rich vegetables, lighter proteins (fish, chicken), and antioxidant-rich fruits support your peak energy phase.',
      color: '#404040'
    },
    luteal: {
      description: 'luteal',
      whatIsHappening: 'Progesterone rises to promote focus on completion and detail. As it falls before your period, you may feel more sensitive—this is your body\'s natural rhythm.',
      whatYouMightNotice: 'You have steady, focused energy in the early days, becoming more introverted as the phase progresses. You may experience breast tenderness, bloating, or food cravings. Feeling task-oriented at first, then potentially more sensitive or irritable before your period, is normal.',
      nutritionSupport: 'Root vegetables, complex carbohydrates, cooked vegetables, and blood sugar-stabilizing meals help manage energy shifts in this phase.',
      deeperInsights: 'If you experience severe symptoms: Some people notice their symptoms are much more intense during this phase—affecting their ability to work, maintain relationships, or feel like themselves. This might be PMDD (Premenstrual Dysphoric Disorder), which happens when your brain responds more intensely to normal hormone changes. About 5-8% of menstruating people experience this. If your symptoms consistently feel overwhelming, this is a medical condition with effective treatments. Consider talking to a healthcare provider who understands hormone-related conditions.',
      color: '#1a1a1a'
    }
  };

  return {
    phase,
    dayInPhase,
    ...phaseData[phase]
  };
}

export function isPeriodDay(
  date: Date,
  lastPeriodStart: Date,
  periodLength: number,
  cycleLength: number
): boolean {
  const dayOfCycle = getDayOfCycle(lastPeriodStart, date, cycleLength);
  return dayOfCycle <= periodLength;
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function parseDate(dateString: string): Date {
  return new Date(dateString + 'T00:00:00');
}
