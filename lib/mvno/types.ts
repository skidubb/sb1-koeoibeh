/**
 * MVNO Pricing Plan Types and Data Models
 *
 * Industry assumptions based on typical MVNO economics:
 * - Average wholesale cost: $8-15 per GB
 * - Voice wholesale: $0.01-0.03 per minute
 * - SMS wholesale: $0.005-0.01 per message
 * - Operational overhead: 20-30% of revenue
 * - Customer acquisition cost (CAC): $50-150
 * - Churn rate: 2-4% monthly
 * - Breakage rate: 15-35% (customers not fully utilizing their plan)
 */

export interface MVNOPlanFeatures {
  dataGB: number;
  voiceMinutes: number;
  smsMessages: number;
  hotspotData?: number; // GB
  internationalCalling?: boolean;
  roaming?: boolean;
  priorityData?: boolean;
  familyLines?: number;
  streaming?: string[]; // e.g., ['Netflix', 'Spotify']
}

export interface WholesaleCosts {
  dataPerGB: number;
  voicePerMinute: number;
  smsPerMessage: number;
  platformFeePerLine: number;
  networkAccessFee: number;
}

export interface OperationalCosts {
  customerAcquisitionCost: number;
  customerSupportMonthly: number;
  billingAndPaymentProcessing: number;
  marketingPerCustomer: number;
  techAndInfrastructure: number;
  overheadPercentage: number; // % of revenue
}

export interface BreakageAssumptions {
  dataUtilization: number; // % of allocated data actually used
  voiceUtilization: number; // % of minutes used
  smsUtilization: number; // % of SMS used
  description: string;
}

export interface RevenueProjections {
  monthlyPrice: number;
  totalCostPerCustomer: number;
  grossMargin: number;
  breakEvenCustomers: number;
  projectedMonthlyRevenue: number;
  projectedMonthlyCosts: number;
  netProfit: number;
  profitMargin: number;
}

export interface MVNOPricingPlan {
  id: string;
  name: string;
  description: string;
  price: number; // monthly price
  features: MVNOPlanFeatures;
  wholesaleCosts: WholesaleCosts;
  operationalCosts: OperationalCosts;
  breakageAssumptions: BreakageAssumptions;
  revenueProjections: RevenueProjections;
  targetMarket: string;
  competitorComparison?: {
    competitor: string;
    theirPrice: number;
    theirFeatures: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PlanTemplate {
  name: string;
  description: string;
  features: MVNOPlanFeatures;
  suggestedPrice: number;
  targetMarket: string;
}

// Industry benchmark constants
export const INDUSTRY_BENCHMARKS = {
  wholesaleCosts: {
    dataPerGB: { min: 8, avg: 11, max: 15 },
    voicePerMinute: { min: 0.01, avg: 0.02, max: 0.03 },
    smsPerMessage: { min: 0.005, avg: 0.0075, max: 0.01 },
    platformFeePerLine: { min: 2, avg: 3.5, max: 5 },
    networkAccessFee: { min: 1, avg: 2, max: 3 },
  },
  operationalCosts: {
    customerAcquisitionCost: { min: 50, avg: 100, max: 150 },
    customerSupportMonthly: { min: 2, avg: 4, max: 6 },
    billingAndPaymentProcessing: { min: 1, avg: 2, max: 3 },
    marketingPerCustomer: { min: 3, avg: 5, max: 8 },
    techAndInfrastructure: { min: 1.5, avg: 3, max: 5 },
    overheadPercentage: { min: 20, avg: 25, max: 30 },
  },
  breakage: {
    lightUsers: {
      dataUtilization: 40,
      voiceUtilization: 30,
      smsUtilization: 25,
      description: 'Light users - high breakage (35-40%)',
    },
    averageUsers: {
      dataUtilization: 65,
      voiceUtilization: 50,
      smsUtilization: 40,
      description: 'Average users - moderate breakage (25-30%)',
    },
    heavyUsers: {
      dataUtilization: 90,
      voiceUtilization: 85,
      smsUtilization: 70,
      description: 'Heavy users - low breakage (10-15%)',
    },
  },
  churnRate: {
    excellent: 1.5,
    good: 2.5,
    average: 3.5,
    poor: 5.0,
  },
  averageCustomerLifetimeMonths: {
    excellent: 48,
    good: 36,
    average: 24,
    poor: 18,
  },
} as const;

export const PLAN_TEMPLATES: PlanTemplate[] = [
  {
    name: 'Budget Starter',
    description: 'Entry-level plan for price-conscious customers',
    features: {
      dataGB: 5,
      voiceMinutes: 500,
      smsMessages: 1000,
    },
    suggestedPrice: 25,
    targetMarket: 'Price-sensitive, light data users',
  },
  {
    name: 'Essential',
    description: 'Balanced plan for everyday users',
    features: {
      dataGB: 15,
      voiceMinutes: 1000,
      smsMessages: 5000,
      hotspotData: 5,
    },
    suggestedPrice: 40,
    targetMarket: 'Average smartphone users',
  },
  {
    name: 'Premium Unlimited',
    description: 'All-inclusive plan for heavy users',
    features: {
      dataGB: 100,
      voiceMinutes: 999999, // "unlimited"
      smsMessages: 999999,
      hotspotData: 50,
      internationalCalling: true,
      roaming: true,
      priorityData: true,
    },
    suggestedPrice: 70,
    targetMarket: 'Heavy data users, business professionals',
  },
  {
    name: 'Family Plus',
    description: '4-line family plan with shared data',
    features: {
      dataGB: 60,
      voiceMinutes: 999999,
      smsMessages: 999999,
      hotspotData: 20,
      familyLines: 4,
      streaming: ['Disney+', 'Paramount+'],
    },
    suggestedPrice: 120,
    targetMarket: 'Families with multiple lines',
  },
  {
    name: 'Senior Saver',
    description: 'Simple plan for seniors with basic needs',
    features: {
      dataGB: 3,
      voiceMinutes: 1500,
      smsMessages: 500,
    },
    suggestedPrice: 20,
    targetMarket: 'Seniors, primarily voice-focused',
  },
];
