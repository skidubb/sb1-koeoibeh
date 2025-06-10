'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { fadeIn, staggerContainer } from '@/lib/animations';
import { GradientButton } from '@/components/ui/gradient-button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { SITE_CONFIG } from '@/lib/constants';
import { Check } from 'lucide-react';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  company: z.string().optional(),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export function Contact() {
  const [isVisible, ref] = useIntersectionObserver();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log(values);
      setIsSubmitting(false);
      setIsSubmitted(true);
      form.reset();
    }, 1500);
  }

  return (
    <section id="contact" className="py-20">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ready to accelerate your growth? Let's discuss how Cardinal Element can help your brand move forward.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              variants={fadeIn('right', 0.3)}
              className="bg-white rounded-lg shadow-sm border border-gray-100 p-8"
            >
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Message Sent!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for reaching out. We'll get back to you as soon as possible.
                  </p>
                  <GradientButton onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </GradientButton>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Your email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Your company" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="How can we help?" 
                              className="min-h-[120px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <GradientButton 
                      type="submit" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </GradientButton>
                  </form>
                </Form>
              )}
            </motion.div>

            {/* Calendly / Contact Info */}
            <motion.div
              variants={fadeIn('left', 0.3)}
              className="flex flex-col"
            >
              <div className="bg-gray-50 rounded-lg p-8 mb-8 border border-gray-100">
                <h3 className="text-xl font-semibold mb-4">Schedule a Call</h3>
                <p className="text-gray-600 mb-6">
                  Prefer a direct conversation? Schedule a 30-minute discovery call to discuss your needs.
                </p>
                <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                  <p className="mb-4 text-gray-600">
                    Use our online scheduling system to find a time that works for you.
                  </p>
                  <GradientButton 
                    variant="secondary"
                    asChild
                  >
                    <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                      Schedule Now
                    </a>
                  </GradientButton>
                </div>
              </div>

              <div className="bg-gray-900 text-white rounded-lg p-8 flex-grow">
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a 
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="text-white hover:text-[#E10C3B] transition-colors"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p>Los Angeles, CA</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Follow Us</p>
                    <div className="flex space-x-4 mt-2">
                      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#E10C3B] transition-colors">
                        LinkedIn
                      </a>
                      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#E10C3B] transition-colors">
                        Twitter
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}