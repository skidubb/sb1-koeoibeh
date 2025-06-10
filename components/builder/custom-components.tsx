'use client';

import { Builder } from '@builder.io/react';
import { GradientButton } from '@/components/ui/gradient-button';
import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';

// Hero Section Component for Builder
function BuilderHeroSection({ 
  title = "Default Title", 
  subtitle = "Default subtitle", 
  buttonText = "Get Started",
  buttonLink = "#"
}: {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
}) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50"></div>
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {title}
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <GradientButton size="lg" className="px-8">
              <a href={buttonLink}>{buttonText}</a>
            </GradientButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Service Card Component for Builder
function BuilderServiceCard({
  title = "Service Title",
  description = "Service description",
  icon = "🚀"
}: {
  title?: string;
  description?: string;
  icon?: string;
}) {
  return (
    <div className="glass-card card-hover rounded-xl p-8">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}

// Register components with Builder
if (typeof window !== 'undefined') {
  Builder.registerComponent(BuilderHeroSection, {
    name: 'Hero Section',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Your Amazing Title',
      },
      {
        name: 'subtitle',
        type: 'string',
        defaultValue: 'Your compelling subtitle goes here',
      },
      {
        name: 'buttonText',
        type: 'string',
        defaultValue: 'Get Started',
      },
      {
        name: 'buttonLink',
        type: 'string',
        defaultValue: '#contact',
      },
    ],
  });

  Builder.registerComponent(BuilderServiceCard, {
    name: 'Service Card',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Service Title',
      },
      {
        name: 'description',
        type: 'longText',
        defaultValue: 'Describe your service here',
      },
      {
        name: 'icon',
        type: 'string',
        defaultValue: '🚀',
      },
    ],
  });

  Builder.registerComponent(GradientButton, {
    name: 'Gradient Button',
    inputs: [
      {
        name: 'children',
        type: 'string',
        defaultValue: 'Click me',
      },
      {
        name: 'variant',
        type: 'string',
        enum: ['default', 'secondary'],
        defaultValue: 'default',
      },
      {
        name: 'size',
        type: 'string',
        enum: ['sm', 'md', 'lg'],
        defaultValue: 'md',
      },
    ],
  });
}

export { BuilderHeroSection, BuilderServiceCard };