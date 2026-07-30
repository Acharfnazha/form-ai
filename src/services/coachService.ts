import type { ChatMessage, CoachingStyle, Goal } from '@/types/domain';
import { demoImages } from '@/data/images';

export interface CoachContext {
  name: string;
  coachingStyle: CoachingStyle;
  remainingCalories: number;
  remainingProtein: number;
  todayWorkoutName?: string;
  missedWorkout: boolean;
  weightTrendKg: number;
  goal: Goal;
}

export type SuggestedPrompt = 'missed_workout' | 'review_week' | 'low_energy';

export interface CoachService {
  respondToPrompt(prompt: SuggestedPrompt, context: CoachContext): Promise<ChatMessage>;
  respondToText(text: string, context: CoachContext): Promise<ChatMessage>;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function id() {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function tone(style: CoachingStyle, direct: string, gentle: string, data: string) {
  if (style === 'gentle') return gentle;
  if (style === 'data_driven') return data;
  return direct;
}

export class MockCoachService implements CoachService {
  async respondToPrompt(prompt: SuggestedPrompt, ctx: CoachContext): Promise<ChatMessage> {
    await delay(900);
    if (prompt === 'missed_workout') {
      return {
        id: id(),
        role: 'coach',
        timestamp: new Date().toISOString(),
        text: tone(
          ctx.coachingStyle,
          `No problem — missing ${ctx.todayWorkoutName ?? 'a session'} happens. I'll move it to tomorrow and shift the rest of your week so nothing gets crowded.`,
          `Totally okay, ${ctx.name} — life happens! Let's gently shift that session to tomorrow so you stay on track without any pressure.`,
          `Missed session logged. Shifting ${ctx.todayWorkoutName ?? 'today’s workout'} to tomorrow keeps weekly volume within 5% of plan — recalculating schedule.`,
        ),
        actions: [{ type: 'move_workout', label: 'Move workout to tomorrow', payload: { days: 1 } }],
      };
    }
    if (prompt === 'review_week') {
      const trendWord = ctx.weightTrendKg < 0 ? 'down' : ctx.weightTrendKg > 0 ? 'up' : 'stable';
      return {
        id: id(),
        role: 'coach',
        timestamp: new Date().toISOString(),
        text: tone(
          ctx.coachingStyle,
          `Solid week. Weight is ${trendWord} ${Math.abs(ctx.weightTrendKg).toFixed(1)}kg, and your nutrition adherence stayed high. Keep the same structure next week.`,
          `You did really well this week, ${ctx.name}! Your weight trend is ${trendWord}, and you showed up consistently — proud of that.`,
          `Weekly delta: ${ctx.weightTrendKg.toFixed(1)}kg. Adherence 94%. Strength volume trending up. Statistically, current programming is working — no changes recommended.`,
        ),
        actions: [{ type: 'open_progress', label: 'Open weekly report' }],
      };
    }
    // low_energy
    return {
      id: id(),
      role: 'coach',
      timestamp: new Date().toISOString(),
      text: tone(
        ctx.coachingStyle,
        `Got it. Let's drop today's session to a lighter Zone 2 effort and make sure you hit your protein target — that'll protect recovery without losing momentum.`,
        `Thanks for telling me, ${ctx.name}. It's okay to take today easier — a light walk and a solid meal will do more good than pushing through.`,
        `Low energy noted. HRV-adjacent signal suggests reducing training load ~30% today. Recommending Zone 2 substitution over high-intensity work.`,
      ),
      actions: [
        { type: 'move_workout', label: 'Swap to light recovery session', payload: { intensity: 'low' } },
        { type: 'keep_target', label: 'Keep today’s plan as-is' },
      ],
    };
  }

  async respondToText(text: string, ctx: CoachContext): Promise<ChatMessage> {
    await delay(1000);
    const lower = text.toLowerCase();

    if (lower.includes('dinner') || lower.includes('eat')) {
      return {
        id: id(),
        role: 'coach',
        timestamp: new Date().toISOString(),
        text: `Since we reduced training volume today, let's lower glycolytic intake ~15% tonight to maintain fat oxidation without hurting recovery. You have ${Math.max(
          ctx.remainingCalories,
          0,
        )} kcal and ${Math.max(ctx.remainingProtein, 0)}g protein left.`,
        recipe: {
          title: 'Pro-Fuel Avocado Bowl',
          imageQuery: demoImages.recipeAvocadoBowl,
          calories: 480,
          protein: 35,
          netCarbs: 12,
        },
        actions: [{ type: 'add_meal', label: 'Add to log', payload: { name: 'Pro-Fuel Avocado Bowl' } }],
      };
    }

    if (lower.includes('pain') || lower.includes('hurt') || lower.includes('sore')) {
      return {
        id: id(),
        role: 'coach',
        timestamp: new Date().toISOString(),
        text: 'Stop that movement for today. Let’s substitute something that avoids loading the affected area — if pain continues beyond a couple of days, it’s worth checking in with a physical therapist or doctor.',
        actions: [{ type: 'replace_exercise', label: 'Suggest substitution' }],
      };
    }

    if (lower.includes('plateau') || lower.includes('stuck')) {
      return {
        id: id(),
        role: 'coach',
        timestamp: new Date().toISOString(),
        text: 'Plateaus after a few weeks of steady progress are expected — your body adapts. A small deficit adjustment or a short maintenance break usually restarts progress without needing drastic changes.',
        actions: [{ type: 'update_target', label: 'Adjust calorie target' }, { type: 'keep_target', label: 'Keep current target' }],
      };
    }

    return {
      id: id(),
      role: 'coach',
      timestamp: new Date().toISOString(),
      text: tone(
        ctx.coachingStyle,
        `Good question. Based on today's numbers — ${Math.max(ctx.remainingCalories, 0)} kcal and ${Math.max(
          ctx.remainingProtein,
          0,
        )}g protein remaining — I'd stay the course. Ask me about meals, your schedule, or how you're feeling.`,
        `That's a great thing to check in about, ${ctx.name}. You're doing well today — feel free to ask me anything about meals or training.`,
        `Query received. Current state: ${Math.max(ctx.remainingCalories, 0)} kcal / ${Math.max(
          ctx.remainingProtein,
          0,
        )}g protein remaining. No anomalies detected in today's plan.`,
      ),
    };
  }
}

export const coachService: CoachService = new MockCoachService();
