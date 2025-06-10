'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { TESTIMONIALS, CASE_METRICS } from '@/lib/constants';
import { QuoteIcon, TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';
import Link from 'next/link';

const CASE_STUDIES = [
  {
    title: 'TechVision: 250% Lead Generation Growth',
    industry: 'SaaS Technology',
    challenge: 'Struggling with low-quality leads and poor conversion rates in a competitive market.',
    solution: 'Implemented AI-driven lead scoring, redesigned the entire customer journey, and optimized multi-channel attribution.',
    results: [
      '250% increase in qualified leads',
      '180% improvement in lead-to-customer conversion',
      '40% reduction in customer acquisition cost',
      '12-month ROI of 420%'
    ],
    testimonial: {
      quote: "Cardinal Element transformed our go-to-market strategy, resulting in a 250% increase in qualified leads within the first quarter.",
      author: "Sara Chen",
      title: "CEO, TechVision"
    }
  },
  {
    title: 'Nexus Innovations: Digital Transformation Success',
    industry: 'Manufacturing Technology',
    challenge: 'Legacy systems hindering growth and inability to leverage data for strategic decisions.',
    solution: 'Comprehensive digital transformation roadmap with AI integration, process automation, and data analytics implementation.',
    results: [
      '400% improvement in operational efficiency',
      '60% reduction in manual processes',
      '300% increase in data-driven decisions',
      'ROI achieved within 8 months'
    ],
    testimonial: {
      quote: "Working with Scott completely changed our approach to digital transformation. His strategic insights helped us navigate complex challenges with clarity and purpose.",
      author: "Michael Rodriguez",
      title: "CTO, Nexus Innovations"
    }
  },
  {
    title: 'Elevation Brands: Strategic Market Positioning',
    industry: 'Consumer Goods',
    challenge: 'Brand differentiation in saturated market with declining market share.',
    solution: 'Complete brand repositioning strategy, competitive analysis, and integrated marketing campaign launch.',
    results: [
      '285% increase in brand awareness',
      '150% growth in market share',
      '320% improvement in customer engagement',
      '18-month revenue growth of $12M+'
    ],
    testimonial: {
      quote: "Scott's ability to blend strategic thinking with tactical execution is unmatched. He delivers results, not just recommendations.",
      author: "Jennifer Torres",
      title: "CMO, Elevation Brands"
    }
  }
];

export default function SuccessStoriesPage() {
  const [isVisible, ref] = useIntersectionObserver();

  const getTestimonialSize = (size: string) => {
    switch(size) {
      case 'sm': return 'col-span-1';
      case 'md': return 'col-span-1 md:col-span-2';
      case 'lg': return 'col-span-1 md:col-span-3';
      default: return 'col-span-1';
    }
  };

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Success Stories</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real results from strategic partnerships. See how Cardinal Element has helped businesses 
              achieve breakthrough growth and transformation.
            </p>
          </motion.div>

          {/* Case Metrics */}
          <motion.div
            variants={fadeIn('up', 0.3)}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {CASE_METRICS.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="glass-card rounded-lg p-6 text-center card-hover"
              >
                <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-2">{item.metric}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Detailed Case Studies */}
          <motion.div
            variants={fadeIn('up', 0.4)}
            className="space-y-16 mb-20"
          >
            <h2 className="text-3xl font-bold text-center mb-12">Detailed Case Studies</h2>
            {CASE_STUDIES.map((study, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="glass-card rounded-xl p-8 md:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                    <div className="inline-block px-3 py-1 bg-[#E10C3B]/10 text-[#E10C3B] text-sm font-medium rounded-full mb-4">
                      {study.industry}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-6">{study.title}</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-2 flex items-center">
                          <Target className="h-5 w-5 text-[#E10C3B] mr-2" />
                          Challenge
                        </h4>
                        <p className="text-gray-600">{study.challenge}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold mb-2 flex items-center">
                          <TrendingUp className="h-5 w-5 text-[#E10C3B] mr-2" />
                          Solution
                        </h4>
                        <p className="text-gray-600">{study.solution}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-4 flex items-center">
                      <DollarSign className="h-5 w-5 text-[#E10C3B] mr-2" />
                      Results Achieved
                    </h4>
                    <ul className="space-y-3 mb-8">
                      {study.results.map((result, i) => (
                        <li key={i} className="flex items-start">
                          <div className="h-2 w-2 rounded-full bg-[#E10C3B] mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700 font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="bg-gray-50 rounded-lg p-6 relative">
                      <QuoteIcon className="h-6 w-6 text-[#E10C3B]/30 absolute top-4 right-4" />
                      <p className="text-gray-700 mb-4 italic">"{study.testimonial.quote}"</p>
                      <div>
                        <p className="font-semibold">{study.testimonial.author}</p>
                        <p className="text-gray-500 text-sm">{study.testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Client Testimonials Grid */}
          <motion.div
            variants={fadeIn('up', 0.6)}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn('up', 0.1 * index)}
                  className={`${getTestimonialSize(testimonial.size)} glass-card rounded-lg p-6 relative card-hover`}
                >
                  <QuoteIcon className="h-8 w-8 text-[#E10C3B]/30 absolute top-4 right-4" />
                  <p className="text-gray-700 mb-6 relative z-10">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-gray-500 text-sm">{testimonial.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            variants={fadeIn('up', 0.8)}
            className="text-center bg-gray-900 text-white rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the growing list of companies that have transformed their business with Cardinal Element's strategic expertise.
            </p>
            <GradientButton asChild>
              <Link href="/#contact">Start Your Transformation →</Link>
            </GradientButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}