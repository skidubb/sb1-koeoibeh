'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { GradientButton } from '@/components/ui/gradient-button';
import Link from 'next/link';

const PRODUCTION_TIERS = [
  {
    name: 'Traditional Production',
    budget: '$50,000 - $150,000',
    features: [
      'Professional camera equipment',
      'Full production crew',
      'Location scouting & permits',
      'Post-production editing',
      'Limited AI integration'
    ],
    description: 'Classic high-quality production with minimal AI assistance',
    bestFor: 'Traditional marketing campaigns and brand videos'
  },
  {
    name: 'AI-Enhanced Production',
    budget: '$25,000 - $75,000',
    features: [
      'Hybrid camera + AI capture',
      'Reduced crew size',
      'Virtual location scouting',
      'AI-assisted editing',
      'Smart content optimization'
    ],
    description: 'Leveraging AI to reduce costs while maintaining quality',
    bestFor: 'Digital-first content and social media campaigns'
  },
  {
    name: 'AI-First Production',
    budget: '$10,000 - $35,000',
    features: [
      'AI-generated visuals',
      'Minimal physical production',
      'Virtual sets & environments',
      'Automated post-production',
      'Real-time content generation'
    ],
    description: 'Cutting-edge AI tools for rapid content creation',
    bestFor: 'High-volume content needs and digital experiments'
  }
];

const TECH_FEATURES = [
  {
    title: 'Virtual Production',
    description: 'LED walls and real-time rendering enabling virtual sets and locations',
    savings: '40-60% vs traditional location shooting'
  },
  {
    title: 'AI-Powered Editing',
    description: 'Automated content assembly and smart editing suggestions',
    savings: '30-50% reduction in post-production time'
  },
  {
    title: 'Generative Assets',
    description: 'AI-created backgrounds, effects, and supplementary content',
    savings: '25-45% savings on asset creation'
  }
];

export default function VideoProductionPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Video Production in the AI Era</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform your video production workflow with AI-powered tools and methodologies that reduce costs while maintaining creative excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {PRODUCTION_TIERS.map((tier, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="glass-card card-hover rounded-xl overflow-hidden"
              >
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 gradient-text">{tier.name}</h3>
                  <p className="text-2xl font-bold text-[#E10C3B] mb-6">{tier.budget}</p>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">FEATURES</h4>
                      <ul className="space-y-2">
                        {tier.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-[#E10C3B] mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-2">BEST FOR</h4>
                      <p className="text-gray-700">{tier.bestFor}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 gradient-bg border-t border-white/30">
                  <GradientButton className="w-full" asChild>
                    <Link href="#contact">Get Started</Link>
                  </GradientButton>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            variants={fadeIn('up', 0.4)}
            className="bg-gray-900 text-white rounded-2xl p-12 mb-20"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">AI Technology Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TECH_FEATURES.map((feature, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-xl font-semibold mb-3 text-[#E10C3B]">{feature.title}</h3>
                  <p className="text-gray-300 mb-4">{feature.description}</p>
                  <p className="text-2xl font-bold">{feature.savings}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn('up', 0.6)}
            className="text-center"
          >
            <GradientButton asChild>
              <Link href="#contact">Schedule Consultation →</Link>
            </GradientButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}