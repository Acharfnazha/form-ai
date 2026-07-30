import type { SubscriptionPlan } from '@/types/domain';

// Typed boundary so a real StoreKit / RevenueCat adapter can be dropped in for a
// development-build release without touching call sites. The Expo Go build always uses
// MockSubscriptionService — no native purchase SDK, no dark patterns, fully reversible.
export interface SubscriptionService {
  purchase(plan: SubscriptionPlan): Promise<{ success: true; plan: SubscriptionPlan }>;
  restore(): Promise<{ success: boolean; plan: SubscriptionPlan }>;
  cancel(): Promise<{ success: true }>;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockSubscriptionService implements SubscriptionService {
  async purchase(plan: SubscriptionPlan) {
    await delay(1200);
    return { success: true as const, plan };
  }

  async restore() {
    await delay(900);
    // Demo adapter: nothing to restore for a fresh install.
    return { success: false, plan: 'free' as SubscriptionPlan };
  }

  async cancel() {
    await delay(600);
    return { success: true as const };
  }
}

export const subscriptionService: SubscriptionService = new MockSubscriptionService();
