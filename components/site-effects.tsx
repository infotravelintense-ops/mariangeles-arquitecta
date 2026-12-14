'use client';

import { SmoothScroll } from '@/components/smooth-scroll';
import { Preloader } from '@/components/preloader';

export function SiteEffects() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
    </>
  );
}
