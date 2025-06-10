'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { GradientButton } from '@/components/ui/gradient-button';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export function StickyFooterCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling 60% of the page
      const scrollThreshold = document.body.scrollHeight * 0.6;
      
      if (window.scrollY > scrollThreshold && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Add a delay before showing the CTA for the first time
    const timer = setTimeout(() => {
      handleScroll();
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-0 left-0 right-0 z-40"
        >
          <div className="bg-gradient-to-r from-[#E10C3B] to-[#FF4D6D] text-white py-4 px-4 shadow-lg">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between">
              <div className="flex-1 text-center sm:text-left mb-4 sm:mb-0">
                <p className="text-lg font-medium">
                  Ready to transform your business strategy?
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <GradientButton 
                  variant="secondary" 
                  className="bg-white hover:bg-gray-50 text-[#E10C3B] border-white"
                  asChild
                >
                  <Link href={`mailto:${SITE_CONFIG.contactEmail}`}>
                    Let's Talk →
                  </Link>
                </GradientButton>
                <button
                  onClick={handleDismiss}
                  className="text-white hover:text-gray-100"
                  aria-label="Dismiss"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}