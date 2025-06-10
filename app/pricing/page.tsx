'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { Check } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';
import Link from 'next/link';

const PRICING_TIERS = [
  {
    name: 'Growth Strategy Sprint',
    idealClient: 'Seed → Series B (≈ $1–20 M ARR) needing clarity and speed',
    structure: '3-week fixed-scope project (½-day kickoff → async research → 90-min read-out)',
    deliverables: [
      'Internal interviews & AI readiness audit',
      'Brand/message gap analysis',
      'Media-mix & GTM roadmap',
      'Lifecycle map with "quick-win" backlog'
    ],
    investment: 'USD $15 K – $25 K one-time',
    addOns: [
      'Creative concept deck (+$5 K)',
      '30-day implementation support (+$7 K)'
    ]
  },
  {
    name: 'Fractional Operator "3:1 LTV : CAC Build-Out"',
    idealClient: 'Series A–C or post-product-market-fit telecom/consumer tech (≈ $10–100 M ARR)',
    structure: 'Part-time CMO/Head-Growth retainer (2–3 days/wk, min 12 wks)',
    deliverables: [
      'GTM leadership across teams',
      'Onboarding redesign & A/B program',
      'Retention & churn-driver playbook',
      'MarTech stack optimisation',
      'Weekly KPI/dashboard cadence'
    ],
    investment: 'USD $12 K – $20 K per month',
    addOns: [
      'Performance bonus tied to CAC or LTV targets (+10–20 %)'
    ]
  },
  {
    name: 'Embedded Advisor "CXO on Call"',
    idealClient: 'Series C–pre-IPO or turnaround ($50–250 M+) needing senior sounding-board',
    structure: 'Monthly advisory (4 hrs live + async) Rolling 3-mo contract',
    deliverables: [
      'Executive coaching & board prep',
      'Org design & talent benchmarks',
      'AI-integration opportunity scans',
      'Quarterly strategy off-site design'
    ],
    investment: 'USD $5 K – $8 K per month',
    addOns: [
      'In-person leadership workshop (+$8 K / day)'
    ]
  }
];

export default function PricingPage() {
  const [isVisible, ref] = useIntersectionObserver();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50"></div>
      <div 
        ref={ref}
        className="container mx-auto px-4 relative z-10"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'show' : 'hidden'}
          className="max-w-7xl mx-auto"
        >
          <motion.div 
            variants={fadeIn('up', 0.2)}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Engagement Models</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Flexible partnership structures designed to deliver maximum impact for your stage and needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PRICING_TIERS.map((tier, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="glass-card card-hover rounded-xl overflow-hidden"
              >
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 gradient-text">{tier.name}</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">IDEAL CLIENT & STAGE</h4>
                      <p className="text-gray-700">{tier.idealClient}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">ENGAGEMENT STRUCTURE</h4>
                      <p className="text-gray-700">{tier.structure}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">CORE DELIVERABLES</h4>
                      <ul className="space-y-2">
                        {tier.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-[#E10C3B] mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">TYPICAL INVESTMENT</h4>
                      <p className="text-2xl font-bold gradient-text">{tier.investment}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">OPTIONAL ADD-ONS</h4>
                      <ul className="space-y-2">
                        {tier.addOns.map((addon, i) => (
                          <li key={i} className="text-gray-700">{addon}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-6 gradient-bg border-t border-white/30">
                  <GradientButton className="w-full" asChild>
                    <Link href="#contact">Schedule Consultation</Link>
                  </GradientButton>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}