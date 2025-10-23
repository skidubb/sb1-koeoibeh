# MVNO Pricing Plan Creator

A comprehensive tool for building and analyzing Mobile Virtual Network Operator (MVNO) pricing plans with real-time cost analysis, breakage modeling, and revenue projections.

## Overview

This tool helps product managers and business analysts create competitive MVNO pricing plans by:

- **Calculating Real Costs**: Accurate wholesale and operational cost modeling
- **Analyzing Breakage**: Understanding how customer usage patterns affect profitability
- **Projecting Revenue**: Detailed financial forecasts and profitability metrics
- **Assessing Competitiveness**: Market positioning and pricing recommendations

## Key Features

### 1. Plan Configuration
- **Data Allocation**: 1GB to 100GB with dynamic cost calculation
- **Voice & SMS**: Configurable minutes and messages (including unlimited options)
- **Premium Features**:
  - Hotspot data sharing
  - International calling
  - Roaming capabilities
  - Priority data access
  - Family line plans

### 2. Cost Modeling

#### Wholesale Costs (Industry Benchmarks)
- **Data**: $8-15 per GB (average: $11/GB)
- **Voice**: $0.01-0.03 per minute (average: $0.02/min)
- **SMS**: $0.005-0.01 per message (average: $0.0075/msg)
- **Platform Fees**: $2-5 per line (average: $3.50/line)
- **Network Access**: $1-3 per line (average: $2/line)

#### Operational Costs
- **Customer Acquisition Cost (CAC)**: $50-150 (average: $100)
  - Amortized over 24-month customer lifetime
- **Customer Support**: $2-6/month (average: $4/month)
- **Billing & Payment Processing**: $1-3/month (average: $2/month)
- **Marketing**: $3-8/month per customer (average: $5/month)
- **Tech & Infrastructure**: $1.50-5/month (average: $3/month)
- **Overhead**: 20-30% of revenue (average: 25%)

### 3. Breakage Analysis

**Breakage** is the phenomenon where customers pay for services they don't fully utilize, creating cost savings for the MVNO.

#### User Profiles

**Light Users** (35-40% breakage)
- Data Utilization: 40%
- Voice Utilization: 30%
- SMS Utilization: 25%
- Typical: Seniors, casual users, Wi-Fi-dependent

**Average Users** (25-30% breakage)
- Data Utilization: 65%
- Voice Utilization: 50%
- SMS Utilization: 40%
- Typical: Regular smartphone users

**Heavy Users** (10-15% breakage)
- Data Utilization: 90%
- Voice Utilization: 85%
- SMS Utilization: 70%
- Typical: Business users, streamers, no Wi-Fi access

### 4. Revenue Projections

The tool calculates:

- **Gross Margin**: Revenue minus wholesale costs
- **Net Profit**: Revenue minus all costs (wholesale + operational)
- **Profit Margin**: Percentage of revenue retained as profit
- **Break-even Customers**: Number of customers needed to cover fixed costs
- **Customer Lifetime Value (CLV)**: Total profit from average customer
- **Payback Period**: Months to recover customer acquisition cost

### 5. Competitiveness Analysis

#### Price per GB Benchmarks
- **Very Competitive**: <$2/GB - Aggressive pricing
- **Competitive**: $2-3/GB - Strong value proposition
- **Market Rate**: $3-4/GB - Standard MVNO pricing
- **Premium**: $4-5.50/GB - Premium brand positioning
- **Overpriced**: >$5.50/GB - Difficult to compete

## Pre-configured Templates

### 1. Budget Starter ($25/month)
- 5GB data, 500 minutes, 1000 SMS
- Target: Price-sensitive, light data users
- Expected breakage: High (~35%)

### 2. Essential ($40/month)
- 15GB data, 1000 minutes, 5000 SMS, 5GB hotspot
- Target: Average smartphone users
- Expected breakage: Moderate (~25%)

### 3. Premium Unlimited ($70/month)
- 100GB data, unlimited voice/SMS, 50GB hotspot
- International calling, roaming, priority data
- Target: Heavy users, business professionals
- Expected breakage: Low (~10%)

### 4. Family Plus ($120/month)
- 4 lines, 60GB shared data, unlimited voice/SMS
- 20GB hotspot, streaming services included
- Target: Families with multiple lines

### 5. Senior Saver ($20/month)
- 3GB data, 1500 minutes, 500 SMS
- Target: Seniors, voice-focused users
- Expected breakage: Very high (~40%)

## Financial Assumptions

### Industry Standards

**Churn Rate**
- Excellent: 1.5% monthly
- Good: 2.5% monthly
- Average: 3.5% monthly
- Poor: 5.0% monthly

**Customer Lifetime**
- Excellent: 48 months
- Good: 36 months
- Average: 24 months
- Poor: 18 months

**Fixed Costs** (assumed)
- Infrastructure & Operations: $50,000/month
- Used for break-even calculations

## Usage Guide

### Basic Workflow

1. **Choose a Template**: Start with a pre-configured plan
2. **Customize Features**: Adjust data, voice, SMS, and premium features
3. **Set Price**: Input your desired monthly price
4. **Configure Assumptions**: Select cost profile and user behavior
5. **Analyze Results**: Review costs, margins, and projections
6. **Export**: Download plan as JSON or copy summary

### Cost Profiles

**Optimistic**: Best wholesale rates, low operational costs
- Use when: Strong MNO relationship, established operations

**Average**: Industry-standard costs
- Use when: General planning, benchmark comparisons

**Conservative**: Highest costs, worst-case scenario
- Use when: Risk assessment, new market entry

### Interpreting Results

#### Healthy Plan Indicators
- ✅ Profit margin > 15%
- ✅ Price per GB < $4
- ✅ CLV > $200
- ✅ Payback period < 12 months

#### Warning Signs
- ⚠️ Profit margin < 10%
- ⚠️ Price per GB > $5
- ⚠️ CLV < $100
- ⚠️ Payback period > 18 months

## Example Analysis

### Sample Plan: "Pro Connect" - $55/month

**Features**
- 30GB data
- Unlimited voice & SMS
- 10GB hotspot
- Priority data

**Costs** (Average profile, Average users)
- Wholesale: $19.50
- Operational: $14.20
- Total: $33.70

**Financials**
- Profit per customer: $21.30
- Profit margin: 38.7%
- Price per GB: $1.83
- Breakage savings: $8.20
- CLV: $511.20

**Assessment**: Very competitive pricing with healthy margins. Excellent value proposition for target market.

## API Reference

### Core Functions

```typescript
// Calculate wholesale costs with breakage
calculateWholesaleCostWithBreakage(
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  breakage: BreakageAssumptions
): number

// Calculate operational costs
calculateOperationalCosts(
  operationalCosts: OperationalCosts,
  monthlyPrice: number
): number

// Calculate breakage savings
calculateBreakageSavings(
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  breakage: BreakageAssumptions
): BreakageSavings

// Calculate revenue projections
calculateRevenueProjections(
  monthlyPrice: number,
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  operationalCosts: OperationalCosts,
  breakage: BreakageAssumptions,
  estimatedCustomers: number
): RevenueProjections

// Calculate customer lifetime value
calculateCustomerLifetimeValue(
  monthlyPrice: number,
  totalCostPerCustomer: number,
  averageLifetimeMonths: number,
  churnRate: number
): CustomerLifetimeValue

// Analyze competitiveness
analyzePlanCompetitiveness(
  monthlyPrice: number,
  features: MVNOPlanFeatures,
  profitMargin: number
): CompetitivenessAnalysis

// Get pricing suggestions
suggestPricing(
  features: MVNOPlanFeatures,
  wholesaleCosts: WholesaleCosts,
  operationalCosts: OperationalCosts,
  breakage: BreakageAssumptions,
  targetMargin: number
): PricingSuggestions
```

## Best Practices

### Pricing Strategy

1. **Start with Costs**: Understand your true costs before setting prices
2. **Know Your Breakage**: Different customer segments have different usage patterns
3. **Consider CLV**: Don't focus solely on monthly profit
4. **Test Market Positioning**: Use competitiveness analysis to guide pricing
5. **Build in Buffer**: Account for unexpected costs and market changes

### Common Pitfalls

❌ **Ignoring Breakage**: Assuming 100% utilization leads to overestimating costs
❌ **Underestimating Churn**: High churn destroys customer lifetime value
❌ **Racing to Bottom**: Lowest price isn't always best strategy
❌ **Forgetting CAC**: Customer acquisition must be factored into profitability
❌ **Static Assumptions**: Market conditions and costs change over time

### Success Factors

✅ **Strong MNO Relationship**: Better wholesale rates improve margins
✅ **Efficient Operations**: Lower CAC and support costs boost profitability
✅ **Right Segmentation**: Match plans to actual customer behavior
✅ **Brand Differentiation**: Justify premium pricing with unique value
✅ **Retention Focus**: Reduce churn to maximize CLV

## Data Sources

Industry benchmarks derived from:
- Public MVNO financial disclosures
- Wireless industry analyst reports
- MNO wholesale rate sheets
- Telecom consulting firm research
- MVNO operator surveys

## Accessing the Tool

Visit `/mvno-pricing` to access the MVNO Pricing Plan Creator.

## Contributing

To extend the tool:

1. **Add Templates**: Update `PLAN_TEMPLATES` in `/lib/mvno/types.ts`
2. **Adjust Benchmarks**: Modify `INDUSTRY_BENCHMARKS` with updated data
3. **Custom Calculations**: Extend functions in `/lib/mvno/calculator.ts`
4. **UI Enhancements**: Update components in `/app/mvno-pricing/page.tsx`

## License

Part of the strategic consulting platform.
