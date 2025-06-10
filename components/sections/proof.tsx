'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { TESTIMONIALS, CASE_METRICS } from '@/lib/constants';
import { QuoteIcon } from 'lucide-react';

export function Proof() {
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
    <section id="proof" className="py-20 bg-gray-900 text-white">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Results That Speak</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Our clients achieve remarkable outcomes through strategic partnership.
              Here's what they have to say.
            </p>
          </motion.div>

          {/* Case Metrics */}
          <motion.div
            variants={fadeIn('up', 0.3)}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            {CASE_METRICS.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="bg-gray-800 rounded-lg p-6 text-center"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-[#E10C3B] mb-2">{item.metric}</h3>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials Masonry */}
          <motion.div
            variants={fadeIn('up', 0.4)}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className={`${getTestimonialSize(testimonial.size)} bg-gray-800 rounded-lg p-6 relative`}
              >
                <QuoteIcon className="h-8 w-8 text-[#E10C3B]/30 absolute top-4 right-4" />
                <p className="text-gray-200 mb-6 relative z-10">{testimonial.quote}</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-gray-400 text-sm">{testimonial.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}