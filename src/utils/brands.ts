import { BILLING_CYCLE_ORDER, BILLING_CYCLE_LABELS, type BillingCycle } from '../config/site';
import type { PricePlan } from '../data/airports';

/** 严格按 月付 -> 季付 -> 半年付 -> 年付 -> 一次性 统一顺序排列套餐 */
export function sortPlansByCycle(plans: PricePlan[]): PricePlan[] {
  return [...plans].sort((a, b) => {
    return (
      BILLING_CYCLE_ORDER.indexOf(a.billingCycle) -
      BILLING_CYCLE_ORDER.indexOf(b.billingCycle)
    );
  });
}

export function getCycleLabel(cycle: BillingCycle): string {
  return BILLING_CYCLE_LABELS[cycle];
}
