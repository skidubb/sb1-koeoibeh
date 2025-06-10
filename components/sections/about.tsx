'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { VALUES } from '@/lib/constants';

export function About() {
  const [isVisible, ref] = useIntersectionObserver();

  return (
    <section id="about" className="py-20 bg-gray-50">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Cardinal Element</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Founded by an experienced marketing executive with a proven track record of driving growth, 
              Cardinal Element combines strategic insight with creative execution to help brands achieve 
              breakthrough results.
            </p>
          </motion.div>

          {/* Values Section */}
          <motion.div 
            variants={fadeIn('up', 0.4)}
          >
            <h3 className="text-2xl font-semibold mb-8 text-center">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {VALUES.map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn('up', 0.1 * index)}
                  className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
                    <span className="text-[#E10C3B] font-semibold">{index + 1}</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}