'use client';

import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

// Placeholder blog posts
const BLOG_POSTS = [
  {
    title: 'The Future of AI in Marketing Strategy',
    excerpt: 'How artificial intelligence is reshaping the landscape of marketing and what it means for your brand.',
    date: new Date('2025-03-15'),
    slug: 'future-of-ai-marketing'
  },
  {
    title: 'Building a Resilient GTM Strategy in Uncertain Times',
    excerpt: 'Strategic approaches to market entry that can withstand economic fluctuations and industry disruptions.',
    date: new Date('2025-02-28'),
    slug: 'resilient-gtm-strategy'
  },
  {
    title: 'Product-Led Growth: A Framework for Success',
    excerpt: 'How to leverage your product as the primary driver of customer acquisition, retention and expansion.',
    date: new Date('2025-02-10'),
    slug: 'product-led-growth-framework'
  }
];

export function Insights() {
  const [isVisible, ref] = useIntersectionObserver();
  useIntersectionObserver();

  return (
    <section id="insights" className="py-20 bg-gray-50">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Insights</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Strategic perspectives on growth, digital transformation, and innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <motion.article
                key={index}
                variants={fadeIn('up', 0.1 * index)}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="h-40 bg-gradient-to-r from-red-50 to-gray-50 flex items-center justify-center">
                  <span className="text-[#E10C3B] text-3xl font-light">Insight</span>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{formatDate(post.date)}</div>
                  <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link 
                    href={`/insights/${post.slug}`}
                    className="inline-flex items-center text-[#E10C3B] font-medium hover:underline"
                  >
                    Read more 
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div 
            variants={fadeIn('up', 0.6)}
            className="text-center mt-12"
          >
            <Link 
              href="/insights"
              className="inline-flex items-center text-gray-700 font-medium hover:text-[#E10C3B] transition-colors"
            >
              View all insights
              <ArrowRight size={16} className="ml-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}