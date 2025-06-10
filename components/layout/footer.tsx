'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Twitter, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/Cardinal Element Logo.jpg"
                alt="Cardinal Element"
                width={32}
                height={32}
                className="rounded-sm"
              />
              <span className="font-bold text-xl">Cardinal Element</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Strategic firepower for brands that want to move.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="hover:text-[#E10C3B]"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a 
                href="https://twitter.com" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="hover:text-[#E10C3B]"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a 
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="hover:text-[#E10C3B]"
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Digital Transformation & AI
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                  GTM & Product Strategy
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Lifecycle Marketing
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Brand Positioning
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Workshops & Leadership
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-2">
                <Mail size={18} className="mt-1 text-[#E10C3B]" />
                <a 
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 text-[#E10C3B]" />
                <span className="text-gray-400">
                  Los Angeles, CA
                </span>
              </li>
              <li>
                <Link 
                  href="/success-stories"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Success Stories
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-500 text-sm">
            © {currentYear} Cardinal Element. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-500 text-sm hover:text-white mr-6">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 text-sm hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}