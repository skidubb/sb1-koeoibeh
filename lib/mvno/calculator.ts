/**
 * MVNO Pricing Calculator
 *
 * Handles all cost calculations, breakage analysis, and revenue projections
 */

import {
  MVNOPlanFeatures,
  WholesaleCosts,
  OperationalCosts,
  BreakageAssumptions,
  RevenueProjections,
  INDUSTRY_BENCHMARKS,
} from './types';

/**
 * Calculate the actual wholesale cost based on breakage assumptions
 * Breakage is the phenomenon where customers don't use all their allocated resources
 */
export function calculateWholesaleCostWithBreakage(
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  breakage: BreakageAssumptions
): number {
  // Calculate actual usage based on breakage
  const actualDataUsed = features.dataGB * (breakage.dataUtilization / 100);
  const actualVoiceUsed = features.voiceMinutes * (breakage.voiceUtilization / 100);
  const actualSMSUsed = features.smsMessages * (breakage.smsUtilization / 100);

  const dataCost = actualDataUsed * wholesaleCosts.dataPerGB;
  const voiceCost = actualVoiceUsed * wholesaleCosts.voicePerMinute;
  const smsCost = actualSMSUsed * wholesaleCosts.smsPerMessage;

  // Add hotspot data if included
  const hotspotCost = features.hotspotData
    ? features.hotspotData * (breakage.dataUtilization / 100) * wholesaleCosts.dataPerGB
    : 0;

  // Additional fees
  const platformFee = wholesaleCosts.platformFeePerLine;
  const networkAccessFee = wholesaleCosts.networkAccessFee;

  const totalWholesaleCost =
    dataCost + voiceCost + smsCost + hotspotCost + platformFee + networkAccessFee;

  return Number(totalWholesaleCost.toFixed(2));
}

/**
 * Calculate total operational costs per customer per month
 */
export function calculateOperationalCosts(
  operationalCosts: OperationalCosts,
  monthlyPrice: number
): number {
  // CAC is amortized over customer lifetime (assume 24 months average)
  const amortizedCAC = operationalCosts.customerAcquisitionCost / 24;

  const monthlyCosts =
    amortizedCAC +
    operationalCosts.customerSupportMonthly +
    operationalCosts.billingAndPaymentProcessing +
    operationalCosts.marketingPerCustomer +
    operationalCosts.techAndInfrastructure;

  // Add overhead percentage
  const overheadCost = monthlyPrice * (operationalCosts.overheadPercentage / 100);

  return Number((monthlyCosts + overheadCost).toFixed(2));
}

/**
 * Calculate breakage savings (money saved due to customers not using full allocation)
 */
export function calculateBreakageSavings(
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  breakage: BreakageAssumptions
): {
  totalSavings: number;
  dataSavings: number;
  voiceSavings: number;
  smsSavings: number;
  breakagePercentage: number;
} {
  // Calculate what we WOULD pay if customers used 100%
  const fullDataCost = features.dataGB * wholesaleCosts.dataPerGB;
  const fullVoiceCost = features.voiceMinutes * wholesaleCosts.voicePerMinute;
  const fullSMSCost = features.smsMessages * wholesaleCosts.smsPerMessage;
  const fullHotspotCost = (features.hotspotData || 0) * wholesaleCosts.dataPerGB;

  // Calculate what we ACTUALLY pay with breakage
  const actualDataCost =
    features.dataGB * (breakage.dataUtilization / 100) * wholesaleCosts.dataPerGB;
  const actualVoiceCost =
    features.voiceMinutes * (breakage.voiceUtilization / 100) * wholesaleCosts.voicePerMinute;
  const actualSMSCost =
    features.smsMessages * (breakage.smsUtilization / 100) * wholesaleCosts.smsPerMessage;
  const actualHotspotCost =
    (features.hotspotData || 0) * (breakage.dataUtilization / 100) * wholesaleCosts.dataPerGB;

  const dataSavings = fullDataCost - actualDataCost;
  const voiceSavings = fullVoiceCost - actualVoiceCost;
  const smsSavings = fullSMSCost - actualSMSCost;
  const hotspotSavings = fullHotspotCost - actualHotspotCost;

  const totalSavings = dataSavings + voiceSavings + smsSavings + hotspotSavings;
  const totalFullCost = fullDataCost + fullVoiceCost + fullSMSCost + fullHotspotCost;
  const breakagePercentage = totalFullCost > 0 ? (totalSavings / totalFullCost) * 100 : 0;

  return {
    totalSavings: Number(totalSavings.toFixed(2)),
    dataSavings: Number(dataSavings.toFixed(2)),
    voiceSavings: Number(voiceSavings.toFixed(2)),
    smsSavings: Number((smsSavings + hotspotSavings).toFixed(2)),
    breakagePercentage: Number(breakagePercentage.toFixed(2)),
  };
}

/**
 * Calculate comprehensive revenue projections
 */
export function calculateRevenueProjections(
  monthlyPrice: number,
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  operationalCosts: OperationalCosts,
  breakage: BreakageAssumptions,
  estimatedCustomers: number = 1000
): RevenueProjections {
  const wholesaleCost = calculateWholesaleCostWithBreakage(features, wholesaleCosts, breakage);
  const opCost = calculateOperationalCosts(operationalCosts, monthlyPrice);
  const totalCostPerCustomer = wholesaleCost + opCost;

  const grossMargin = monthlyPrice - wholesaleCost;
  const netProfit = monthlyPrice - totalCostPerCustomer;
  const profitMargin = (netProfit / monthlyPrice) * 100;

  // Break-even calculation: How many customers needed to cover fixed costs
  // Assuming fixed monthly costs of $50,000 (infrastructure, team, etc.)
  const fixedMonthlyCosts = 50000;
  const breakEvenCustomers = Math.ceil(fixedMonthlyCosts / netProfit);

  const projectedMonthlyRevenue = monthlyPrice * estimatedCustomers;
  const projectedMonthlyCosts = totalCostPerCustomer * estimatedCustomers;

  return {
    monthlyPrice,
    totalCostPerCustomer: Number(totalCostPerCustomer.toFixed(2)),
    grossMargin: Number(grossMargin.toFixed(2)),
    breakEvenCustomers,
    projectedMonthlyRevenue: Number(projectedMonthlyRevenue.toFixed(2)),
    projectedMonthlyCosts: Number(projectedMonthlyCosts.toFixed(2)),
    netProfit: Number(netProfit.toFixed(2)),
    profitMargin: Number(profitMargin.toFixed(2)),
  };
}

/**
 * Calculate Customer Lifetime Value (CLV)
 */
export function calculateCustomerLifetimeValue(
  monthlyPrice: number,
  totalCostPerCustomer: number,
  averageLifetimeMonths: number = 24,
  churnRate: number = 3.5
): {
  clv: number;
  totalRevenue: number;
  totalCosts: number;
  lifetimeProfit: number;
  paybackPeriodMonths: number;
} {
  // Adjust lifetime based on churn rate
  const adjustedLifetime = Math.min(averageLifetimeMonths, 100 / churnRate);

  const totalRevenue = monthlyPrice * adjustedLifetime;
  const totalCosts = totalCostPerCustomer * adjustedLifetime;
  const lifetimeProfit = totalRevenue - totalCosts;

  // Calculate payback period (when we recover CAC)
  const monthlyProfit = monthlyPrice - totalCostPerCustomer;
  const paybackPeriodMonths =
    monthlyProfit > 0 ? Math.ceil((totalCostPerCustomer * 24) / monthlyProfit) : 999;

  return {
    clv: Number(lifetimeProfit.toFixed(2)),
    totalRevenue: Number(totalRevenue.toFixed(2)),
    totalCosts: Number(totalCosts.toFixed(2)),
    lifetimeProfit: Number(lifetimeProfit.toFixed(2)),
    paybackPeriodMonths: Math.min(paybackPeriodMonths, adjustedLifetime),
  };
}

/**
 * Get default wholesale costs based on industry benchmarks
 */
export function getDefaultWholesaleCosts(
  costProfile: 'optimistic' | 'average' | 'conservative' = 'average'
): WholesaleCosts {
  const profile = costProfile === 'optimistic' ? 'min' : costProfile === 'conservative' ? 'max' : 'avg';

  return {
    dataPerGB: INDUSTRY_BENCHMARKS.wholesaleCosts.dataPerGB[profile],
    voicePerMinute: INDUSTRY_BENCHMARKS.wholesaleCosts.voicePerMinute[profile],
    smsPerMessage: INDUSTRY_BENCHMARKS.wholesaleCosts.smsPerMessage[profile],
    platformFeePerLine: INDUSTRY_BENCHMARKS.wholesaleCosts.platformFeePerLine[profile],
    networkAccessFee: INDUSTRY_BENCHMARKS.wholesaleCosts.networkAccessFee[profile],
  };
}

/**
 * Get default operational costs based on industry benchmarks
 */
export function getDefaultOperationalCosts(
  costProfile: 'optimistic' | 'average' | 'conservative' = 'average'
): OperationalCosts {
  const profile = costProfile === 'optimistic' ? 'min' : costProfile === 'conservative' ? 'max' : 'avg';

  return {
    customerAcquisitionCost: INDUSTRY_BENCHMARKS.operationalCosts.customerAcquisitionCost[profile],
    customerSupportMonthly: INDUSTRY_BENCHMARKS.operationalCosts.customerSupportMonthly[profile],
    billingAndPaymentProcessing: INDUSTRY_BENCHMARKS.operationalCosts.billingAndPaymentProcessing[profile],
    marketingPerCustomer: INDUSTRY_BENCHMARKS.operationalCosts.marketingPerCustomer[profile],
    techAndInfrastructure: INDUSTRY_BENCHMARKS.operationalCosts.techAndInfrastructure[profile],
    overheadPercentage: INDUSTRY_BENCHMARKS.operationalCosts.overheadPercentage[profile],
  };
}

/**
 * Analyze plan competitiveness
 */
export function analyzePlanCompetitiveness(
  monthlyPrice: number,
  features: MVNOPlanFeatures,
  profitMargin: number
): {
  competitiveness: 'very-competitive' | 'competitive' | 'market-rate' | 'premium' | 'overpriced';
  recommendation: string;
  pricePerGB: number;
} {
  const pricePerGB = monthlyPrice / features.dataGB;

  let competitiveness: 'very-competitive' | 'competitive' | 'market-rate' | 'premium' | 'overpriced';
  let recommendation: string;

  // Industry benchmarks for price per GB
  if (pricePerGB < 2) {
    competitiveness = 'very-competitive';
    recommendation = 'Excellent value. May attract high volume of price-sensitive customers.';
  } else if (pricePerGB < 3) {
    competitiveness = 'competitive';
    recommendation = 'Good value. Competitive with major MVNOs.';
  } else if (pricePerGB < 4) {
    competitiveness = 'market-rate';
    recommendation = 'Market-rate pricing. Differentiate with features or service quality.';
  } else if (pricePerGB < 5.5) {
    competitiveness = 'premium';
    recommendation = 'Premium pricing. Requires strong brand, exceptional service, or unique features.';
  } else {
    competitiveness = 'overpriced';
    recommendation = 'High pricing. Difficult to compete unless targeting niche market with specific needs.';
  }

  // Adjust based on profit margin
  if (profitMargin < 10) {
    recommendation += ' Warning: Low profit margin may not be sustainable.';
  } else if (profitMargin > 40) {
    recommendation += ' High profit margin provides room for promotions or feature additions.';
  }

  return {
    competitiveness,
    recommendation,
    pricePerGB: Number(pricePerGB.toFixed(2)),
  };
}

/**
 * Generate pricing suggestions based on costs and target margin
 */
export function suggestPricing(
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  operationalCosts: OperationalCosts,
  breakage: BreakageAssumptions,
  targetMargin: number = 25 // target profit margin %
): {
  minimumPrice: number;
  suggestedPrice: number;
  premiumPrice: number;
  reasoning: string;
} {
  const wholesaleCost = calculateWholesaleCostWithBreakage(features, wholesaleCosts, breakage);
  const opCost = calculateOperationalCosts(operationalCosts, 50); // Use placeholder for overhead calc

  // Minimum price to break even
  const minimumPrice = Math.ceil(wholesaleCost + opCost);

  // Suggested price with target margin
  const suggestedPrice = Math.ceil(minimumPrice / (1 - targetMargin / 100));

  // Premium price (35% margin)
  const premiumPrice = Math.ceil(minimumPrice / (1 - 0.35));

  const reasoning = `Based on wholesale costs of $${wholesaleCost.toFixed(2)} and operational costs of ~$${opCost.toFixed(2)}, ` +
    `minimum viable price is $${minimumPrice}. Suggested price of $${suggestedPrice} provides ${targetMargin}% profit margin. ` +
    `Premium pricing at $${premiumPrice} offers 35% margin for brands with strong positioning.`;

  return {
    minimumPrice,
    suggestedPrice,
    premiumPrice,
    reasoning,
  };
}
