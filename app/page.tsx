import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Approach } from '@/components/sections/approach';
import { Insights } from '@/components/sections/insights';
import { Contact } from '@/components/sections/contact';
import { StickyFooterCTA } from '@/components/sections/sticky-footer-cta';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Approach />
      <Insights />
      <Contact />
      <StickyFooterCTA />
    </>
  );
}