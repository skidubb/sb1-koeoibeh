'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer, cardVariants } from '@/lib/animations';
import { SERVICES } from '@/lib/constants';
import { Cpu, Rocket, LifeBuoy, Target, Shield } from 'lucide-react';
import { useGSAPHoverEffect } from '@/lib/utils';

export function Services() {
  const [isVisible, ref] = useIntersectionObserver();
  useGSAPHoverEffect('.service-card');

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Cpu': return <Cpu size={32} className="text-[#E10C3B]" />;
      case 'Rocket': return <Rocket size={32} className="text-[#E10C3B]" />;
      case 'LifeBuoy': return <LifeBuoy size={32} className="text-[#E10C3B]" />;
      case 'Target': return <Target size={32} className="text-[#E10C3B]" />;
      case 'Shield': return <Shield size={32} className="text-[#E10C3B]" />;
      default: return <Cpu size={32} className="text-[#E10C3B]" />;
    }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white"></div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We provide strategic consulting services tailored to help brands achieve breakthrough growth 
              and digital transformation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                whileHover="hover"
                className="service-card glass-card card-hover rounded-xl p-8"
              >
                <div className="mb-5">
                  {getIcon(service.icon)}
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}