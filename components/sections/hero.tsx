'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';
import { SITE_CONFIG } from '@/lib/constants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background circles */}
      <motion.div 
        className="absolute -top-10 -right-10 w-96 h-96 bg-red-50 rounded-full opacity-40 blur-3xl"
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [0.4, 0.5, 0.4]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
      />
      <motion.div 
        className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#E10C3B]/10 rounded-full opacity-30 blur-3xl"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.4, 0.3]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse',
          delay: 1
        }}
      />

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight md:leading-tight lg:leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              AI is not a Gentle Evolution.
              <span className="block relative">
                This is a
                <span className="relative">
                  <span className="relative z-10 text-[#E10C3B]"> Revolution</span>
                  <motion.span 
                    className="absolute bottom-1 left-0 right-0 h-3 bg-[#E10C3B]/20 z-0"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: 1 }}
                  />
                </span>
                <span className="text-[#E10C3B]">.</span>
              </span>
            </motion.h1>

            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Don't get left behind. Accelerate growth through AI-Driven Marketing, Product Development, and Customer Experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <GradientButton 
                size="lg" 
                className="px-8 group"
                asChild
              >
                <Link href="#contact">
                  Free Consultation
                  <motion.span
                    className="inline-block ml-2"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </Link>
              </GradientButton>
              <Link 
                href="#services" 
                className="text-gray-600 hover:text-[#E10C3B] transition-colors"
              >
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8, 
          delay: 1.2,
          y: {
            duration: 0.8,
            repeat: Infinity,
            repeatType: 'reverse'
          }
        }}
      >
        <div className="w-1 h-12 mx-auto">
          <div className="w-full h-full bg-gradient-to-b from-transparent to-[#E10C3B] rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}