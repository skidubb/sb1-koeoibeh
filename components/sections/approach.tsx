'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { APPROACH_STEPS } from '@/lib/constants';
import { Check } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';
import Link from 'next/link';

export function Approach() {
  const [isVisible, ref] = useIntersectionObserver();

  return (
    <section id="approach" className="py-20 bg-white">
      <div 
        ref={ref}
        className="container mx-auto px-4"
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Approach</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology that drives results and ensures successful outcomes
              for every engagement.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {APPROACH_STEPS.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#E10C3B] text-white flex items-center justify-center font-bold text-xl">
                  {index + 1}
                </div>
                
                {/* Step Content */}
                <div className="bg-gray-50 rounded-lg p-8 pt-10 border border-gray-100 h-full">
                  <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-gray-600 mb-6">{step.description}</p>
                  
                  <ul className="space-y-3">
                    {step.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <span className="mr-2 mt-1 bg-red-50 rounded-full p-0.5">
                          <Check size={14} className="text-[#E10C3B]" />
                        </span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Connection Line (only for first two steps) */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-200">
                    <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#E10C3B]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeIn('up', 0.6)}
            className="text-center mt-16"
          >
            <GradientButton asChild>
              <Link href="/pricing">View Engagement Models →</Link>
            </GradientButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}