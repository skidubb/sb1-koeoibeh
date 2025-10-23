'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import {
  AlertCircle,
  TrendingUp,
  DollarSign,
  Users,
  Zap,
  Download,
  Copy,
  Sparkles,
} from 'lucide-react';

import {
  MVNOPlanFeatures,
  BreakageAssumptions,
  INDUSTRY_BENCHMARKS,
  PLAN_TEMPLATES,
  PlanTemplate,
} from '@/lib/mvno/types';

import {
  calculateWholesaleCostWithBreakage,
  calculateOperationalCosts,
  calculateBreakageSavings,
  calculateRevenueProjections,
  calculateCustomerLifetimeValue,
  analyzePlanCompetitiveness,
  suggestPricing,
  getDefaultWholesaleCosts,
  getDefaultOperationalCosts,
} from '@/lib/mvno/calculator';

type CostProfile = 'optimistic' | 'average' | 'conservative';
type UserProfile = 'lightUsers' | 'averageUsers' | 'heavyUsers';

export default function MVNOPricingCreator() {
  // Plan configuration
  const [planName, setPlanName] = useState('Custom Plan');
  const [monthlyPrice, setMonthlyPrice] = useState(45);
  const [dataGB, setDataGB] = useState(15);
  const [voiceMinutes, setVoiceMinutes] = useState(1000);
  const [smsMessages, setSmsMessages] = useState(5000);
  const [hotspotData, setHotspotData] = useState(5);
  const [hasHotspot, setHasHotspot] = useState(true);
  const [hasInternational, setHasInternational] = useState(false);
  const [hasRoaming, setHasRoaming] = useState(false);
  const [hasPriorityData, setHasPriorityData] = useState(false);
  const [familyLines, setFamilyLines] = useState(1);

  // Cost assumptions
  const [costProfile, setCostProfile] = useState<CostProfile>('average');
  const [userProfile, setUserProfile] = useState<UserProfile>('averageUsers');
  const [estimatedCustomers, setEstimatedCustomers] = useState(1000);

  // Load template
  const loadTemplate = (template: PlanTemplate) => {
    setPlanName(template.name);
    setDataGB(template.features.dataGB);
    setVoiceMinutes(template.features.voiceMinutes);
    setSmsMessages(template.features.smsMessages);
    setHotspotData(template.features.hotspotData || 0);
    setHasHotspot(!!template.features.hotspotData);
    setHasInternational(!!template.features.internationalCalling);
    setHasRoaming(!!template.features.roaming);
    setHasPriorityData(!!template.features.priorityData);
    setFamilyLines(template.features.familyLines || 1);
    setMonthlyPrice(template.suggestedPrice);
  };

  // Calculate all metrics
  const metrics = useMemo(() => {
    const features: MVNOPlanFeatures = {
      dataGB,
      voiceMinutes,
      smsMessages,
      hotspotData: hasHotspot ? hotspotData : undefined,
      internationalCalling: hasInternational,
      roaming: hasRoaming,
      priorityData: hasPriorityData,
      familyLines: familyLines > 1 ? familyLines : undefined,
    };

    const wholesaleCosts = getDefaultWholesaleCosts(costProfile);
    const operationalCosts = getDefaultOperationalCosts(costProfile);
    const breakage = INDUSTRY_BENCHMARKS.breakage[userProfile];

    const wholesaleCost = calculateWholesaleCostWithBreakage(features, wholesaleCosts, breakage);
    const opCost = calculateOperationalCosts(operationalCosts, monthlyPrice);
    const breakageSavings = calculateBreakageSavings(features, wholesaleCosts, breakage);
    const revenueProjections = calculateRevenueProjections(
      monthlyPrice,
      features,
      wholesaleCosts,
      operationalCosts,
      breakage,
      estimatedCustomers
    );
    const clv = calculateCustomerLifetimeValue(
      monthlyPrice,
      revenueProjections.totalCostPerCustomer,
      24,
      INDUSTRY_BENCHMARKS.churnRate.average
    );
    const competitiveness = analyzePlanCompetitiveness(
      monthlyPrice,
      features,
      revenueProjections.profitMargin
    );
    const pricingSuggestions = suggestPricing(
      features,
      wholesaleCosts,
      operationalCosts,
      breakage,
      25
    );

    return {
      features,
      wholesaleCosts,
      operationalCosts,
      breakage,
      wholesaleCost,
      opCost,
      breakageSavings,
      revenueProjections,
      clv,
      competitiveness,
      pricingSuggestions,
    };
  }, [
    dataGB,
    voiceMinutes,
    smsMessages,
    hotspotData,
    hasHotspot,
    hasInternational,
    hasRoaming,
    hasPriorityData,
    familyLines,
    monthlyPrice,
    costProfile,
    userProfile,
    estimatedCustomers,
  ]);

  const exportPlan = () => {
    const planData = {
      planName,
      monthlyPrice,
      features: metrics.features,
      costs: {
        wholesale: metrics.wholesaleCost,
        operational: metrics.opCost,
        total: metrics.revenueProjections.totalCostPerCustomer,
      },
      breakage: metrics.breakageSavings,
      revenue: metrics.revenueProjections,
      clv: metrics.clv,
      competitiveness: metrics.competitiveness,
      assumptions: {
        costProfile,
        userProfile,
        breakageRate: `${metrics.breakageSavings.breakagePercentage}%`,
      },
      generatedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(planData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${planName.replace(/\s+/g, '-').toLowerCase()}-pricing.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    const summary = `
${planName} - $${monthlyPrice}/month

Features:
- ${dataGB}GB Data
- ${voiceMinutes === 999999 ? 'Unlimited' : voiceMinutes} Voice Minutes
- ${smsMessages === 999999 ? 'Unlimited' : smsMessages} SMS Messages
${hasHotspot ? `- ${hotspotData}GB Hotspot` : ''}
${hasInternational ? '- International Calling' : ''}
${hasRoaming ? '- Roaming' : ''}
${hasPriorityData ? '- Priority Data' : ''}
${familyLines > 1 ? `- ${familyLines} Family Lines` : ''}

Financial Analysis:
- Wholesale Cost: $${metrics.wholesaleCost}
- Operational Cost: $${metrics.opCost}
- Total Cost: $${metrics.revenueProjections.totalCostPerCustomer}
- Profit per Customer: $${metrics.revenueProjections.netProfit}
- Profit Margin: ${metrics.revenueProjections.profitMargin}%
- Breakage Savings: $${metrics.breakageSavings.totalSavings}
- Customer Lifetime Value: $${metrics.clv.clv}
- Price per GB: $${metrics.competitiveness.pricePerGB}

Recommendation: ${metrics.competitiveness.recommendation}
    `.trim();

    navigator.clipboard.writeText(summary);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-8 w-8 text-[#E10C3B]" />
            <h1 className="text-4xl font-bold tracking-tight">MVNO Pricing Plan Creator</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Build and analyze mobile virtual network operator pricing plans with real-time cost
            analysis, breakage modeling, and revenue projections.
          </p>
        </div>

        {/* Quick Templates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Quick Start Templates
            </CardTitle>
            <CardDescription>
              Load a pre-configured template and customize it to your needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {PLAN_TEMPLATES.map((template) => (
                <Button
                  key={template.name}
                  variant="outline"
                  className="h-auto py-4 px-4 flex flex-col items-start gap-2"
                  onClick={() => loadTemplate(template)}
                >
                  <div className="font-semibold">{template.name}</div>
                  <div className="text-xs text-muted-foreground text-left">
                    {template.description}
                  </div>
                  <div className="text-sm font-medium text-[#E10C3B]">
                    ${template.suggestedPrice}/mo
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Configuration */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Plan Configuration</CardTitle>
                <CardDescription>Define your pricing plan features and pricing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Plan Name and Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="planName">Plan Name</Label>
                    <Input
                      id="planName"
                      value={planName}
                      onChange={(e) => setPlanName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="monthlyPrice">Monthly Price ($)</Label>
                    <Input
                      id="monthlyPrice"
                      type="number"
                      value={monthlyPrice}
                      onChange={(e) => setMonthlyPrice(Number(e.target.value))}
                    />
                  </div>
                </div>

                {/* Data Allocation */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Data Allocation: {dataGB}GB</Label>
                    <span className="text-sm text-muted-foreground">
                      ${(metrics.wholesaleCost * (dataGB / (dataGB + 0.01))).toFixed(2)} cost
                    </span>
                  </div>
                  <Slider
                    value={[dataGB]}
                    onValueChange={(value) => setDataGB(value[0])}
                    min={1}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Voice Minutes */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>
                      Voice Minutes: {voiceMinutes === 999999 ? 'Unlimited' : voiceMinutes}
                    </Label>
                  </div>
                  <Slider
                    value={[voiceMinutes === 999999 ? 5000 : voiceMinutes]}
                    onValueChange={(value) =>
                      setVoiceMinutes(value[0] >= 5000 ? 999999 : value[0])
                    }
                    min={100}
                    max={5000}
                    step={100}
                    className="w-full"
                  />
                </div>

                {/* SMS Messages */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>SMS Messages: {smsMessages === 999999 ? 'Unlimited' : smsMessages}</Label>
                  </div>
                  <Slider
                    value={[smsMessages === 999999 ? 10000 : smsMessages]}
                    onValueChange={(value) =>
                      setSmsMessages(value[0] >= 10000 ? 999999 : value[0])
                    }
                    min={100}
                    max={10000}
                    step={100}
                    className="w-full"
                  />
                </div>

                {/* Additional Features */}
                <div className="space-y-4 pt-4 border-t">
                  <Label className="text-base">Additional Features</Label>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="hotspot">Hotspot Data</Label>
                    <Switch id="hotspot" checked={hasHotspot} onCheckedChange={setHasHotspot} />
                  </div>

                  {hasHotspot && (
                    <div className="space-y-2 pl-4">
                      <Label>Hotspot: {hotspotData}GB</Label>
                      <Slider
                        value={[hotspotData]}
                        onValueChange={(value) => setHotspotData(value[0])}
                        min={0}
                        max={50}
                        step={5}
                        className="w-full"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <Label htmlFor="international">International Calling</Label>
                    <Switch
                      id="international"
                      checked={hasInternational}
                      onCheckedChange={setHasInternational}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="roaming">Roaming</Label>
                    <Switch id="roaming" checked={hasRoaming} onCheckedChange={setHasRoaming} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="priority">Priority Data</Label>
                    <Switch
                      id="priority"
                      checked={hasPriorityData}
                      onCheckedChange={setHasPriorityData}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Family Lines: {familyLines}</Label>
                    <Slider
                      value={[familyLines]}
                      onValueChange={(value) => setFamilyLines(value[0])}
                      min={1}
                      max={6}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Assumptions</CardTitle>
                <CardDescription>Configure cost assumptions and customer behavior</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="costProfile">Cost Profile</Label>
                  <Select value={costProfile} onValueChange={(v) => setCostProfile(v as CostProfile)}>
                    <SelectTrigger id="costProfile">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="optimistic">
                        Optimistic (Best wholesale rates)
                      </SelectItem>
                      <SelectItem value="average">Average (Industry standard)</SelectItem>
                      <SelectItem value="conservative">
                        Conservative (Highest costs)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Data: ${metrics.wholesaleCosts.dataPerGB}/GB, Voice: $
                    {metrics.wholesaleCosts.voicePerMinute}/min
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="userProfile">User Behavior Profile</Label>
                  <Select value={userProfile} onValueChange={(v) => setUserProfile(v as UserProfile)}>
                    <SelectTrigger id="userProfile">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lightUsers">Light Users (High Breakage ~35%)</SelectItem>
                      <SelectItem value="averageUsers">
                        Average Users (Moderate Breakage ~25%)
                      </SelectItem>
                      <SelectItem value="heavyUsers">Heavy Users (Low Breakage ~10%)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">{metrics.breakage.description}</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customers">Estimated Customers: {estimatedCustomers.toLocaleString()}</Label>
                  <Slider
                    value={[estimatedCustomers]}
                    onValueChange={(value) => setEstimatedCustomers(value[0])}
                    min={100}
                    max={10000}
                    step={100}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Analysis */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Cost Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Wholesale Cost (with breakage)</span>
                    <span className="text-lg font-bold">${metrics.wholesaleCost}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Operational Cost</span>
                    <span className="text-lg font-bold">${metrics.opCost}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="font-semibold">Total Cost per Customer</span>
                    <span className="text-xl font-bold text-[#E10C3B]">
                      ${metrics.revenueProjections.totalCostPerCustomer}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-2 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Monthly Price</span>
                    <span className="text-lg font-bold text-green-600">${monthlyPrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Profit per Customer</span>
                    <span
                      className={`text-lg font-bold ${metrics.revenueProjections.netProfit > 0 ? 'text-green-600' : 'text-red-600'}`}
                    >
                      ${metrics.revenueProjections.netProfit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Profit Margin</span>
                    <span
                      className={`text-xl font-bold ${metrics.revenueProjections.profitMargin > 15 ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {metrics.revenueProjections.profitMargin}%
                    </span>
                  </div>
                </div>

                {metrics.revenueProjections.profitMargin < 10 && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Warning: Profit margin is below 10%. Consider increasing price or reducing
                      costs.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Breakage Analysis
                </CardTitle>
                <CardDescription>
                  Cost savings from customers not using full allocation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                  <div className="text-sm text-muted-foreground">Total Breakage Savings</div>
                  <div className="text-3xl font-bold text-green-600">
                    ${metrics.breakageSavings.totalSavings}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metrics.breakageSavings.breakagePercentage}% effective breakage rate
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Data Savings</span>
                    <span className="font-medium">${metrics.breakageSavings.dataSavings}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Voice Savings</span>
                    <span className="font-medium">${metrics.breakageSavings.voiceSavings}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">SMS/Other Savings</span>
                    <span className="font-medium">${metrics.breakageSavings.smsSavings}</span>
                  </div>
                </div>

                <Alert>
                  <AlertDescription className="text-xs">
                    Breakage is a key profitability driver for MVNOs. {userProfile === 'lightUsers' ? 'Light users' : userProfile === 'averageUsers' ? 'Average users' : 'Heavy users'} typically use{' '}
                    {metrics.breakage.dataUtilization}% of their data allocation.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Revenue Projections
                </CardTitle>
                <CardDescription>
                  Based on {estimatedCustomers.toLocaleString()} customers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <div className="text-xs text-muted-foreground">Monthly Revenue</div>
                    <div className="text-xl font-bold text-blue-600">
                      ${metrics.revenueProjections.projectedMonthlyRevenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                    <div className="text-xs text-muted-foreground">Monthly Costs</div>
                    <div className="text-xl font-bold text-purple-600">
                      ${metrics.revenueProjections.projectedMonthlyCosts.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                  <div className="text-sm text-muted-foreground">Net Monthly Profit</div>
                  <div className="text-3xl font-bold text-green-600">
                    $
                    {(
                      metrics.revenueProjections.projectedMonthlyRevenue -
                      metrics.revenueProjections.projectedMonthlyCosts
                    ).toLocaleString()}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="text-sm">Break-even Customers</span>
                    <span className="font-medium">
                      {metrics.revenueProjections.breakEvenCustomers.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Customer Lifetime Value</span>
                    <span className="font-medium text-green-600">${metrics.clv.clv}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Payback Period</span>
                    <span className="font-medium">{metrics.clv.paybackPeriodMonths} months</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Market Competitiveness
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Price per GB</span>
                    <span className="text-lg font-bold">${metrics.competitiveness.pricePerGB}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Competitiveness</span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        metrics.competitiveness.competitiveness === 'very-competitive'
                          ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
                          : metrics.competitiveness.competitiveness === 'competitive'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : metrics.competitiveness.competitiveness === 'market-rate'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300'
                              : metrics.competitiveness.competitiveness === 'premium'
                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                                : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                      }`}
                    >
                      {metrics.competitiveness.competitiveness.charAt(0).toUpperCase() +
                        metrics.competitiveness.competitiveness.slice(1).replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <Alert>
                  <AlertDescription className="text-sm">
                    {metrics.competitiveness.recommendation}
                  </AlertDescription>
                </Alert>

                <div className="pt-4 border-t space-y-2">
                  <div className="text-sm font-medium">Pricing Suggestions</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 bg-slate-50 dark:bg-slate-900 rounded">
                      <div className="text-xs text-muted-foreground">Minimum</div>
                      <div className="font-bold">${metrics.pricingSuggestions.minimumPrice}</div>
                    </div>
                    <div className="text-center p-2 bg-green-50 dark:bg-green-950 rounded">
                      <div className="text-xs text-muted-foreground">Suggested</div>
                      <div className="font-bold text-green-600">
                        ${metrics.pricingSuggestions.suggestedPrice}
                      </div>
                    </div>
                    <div className="text-center p-2 bg-purple-50 dark:bg-purple-950 rounded">
                      <div className="text-xs text-muted-foreground">Premium</div>
                      <div className="font-bold text-purple-600">
                        ${metrics.pricingSuggestions.premiumPrice}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {metrics.pricingSuggestions.reasoning}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Export Actions */}
            <div className="flex gap-4">
              <Button onClick={exportPlan} className="flex-1" size="lg">
                <Download className="mr-2 h-4 w-4" />
                Export Plan
              </Button>
              <Button onClick={copyToClipboard} variant="outline" className="flex-1" size="lg">
                <Copy className="mr-2 h-4 w-4" />
                Copy Summary
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
