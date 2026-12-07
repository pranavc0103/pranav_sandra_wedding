import React, { useEffect } from 'react';
import './styles/global.css';

import weddingConfig from './data/weddingConfig';
import { galleryImages } from './data/galleryData';

import HeroSection from './components/HeroSection';
import CountdownTimer from './components/CountdownTimer';
import OurStory from './components/OurStory';
import EventDetails from './components/EventDetails';
import PhotoGallery from './components/PhotoGallery';
import InvitationClosing from './components/InvitationClosing';
import Footer from './components/Footer';

/**
 * useRevealOnScroll
 *
 * Observes all elements with class "reveal" and adds "is-visible"
 * when they enter the viewport. Respects prefers-reduced-motion by
 * setting all visible immediately if motion is reduced.
 */
function useRevealOnScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      // Skip animation — make all revealed immediately
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Once visible, stop observing
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    // Observe all current reveal elements
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/**
 * App
 *
 * Root component. Assembles all sections in order.
 * All wedding data flows from weddingConfig — no hardcoded details in components.
 */
export default function App() {
  useRevealOnScroll();

  return (
    <>
      {/* Skip to main content (accessibility) */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <main id="main-content">
        {/* Section 1: Hero */}
        <HeroSection config={weddingConfig} />

        {/* Section 2: Countdown */}
        <CountdownTimer config={weddingConfig} />

        {/* Section 3: Ceremony + Reception details with Location QR Codes */}
        <EventDetails config={weddingConfig} />

        {/* Section 4: Our Story – A Decade of Togetherness */}
        <OurStory config={weddingConfig} />

        {/* Section 5: Photo Gallery */}
        <PhotoGallery images={galleryImages} />

        {/* Section 8: Invitation Closing */}
        <InvitationClosing config={weddingConfig} />
      </main>

      {/* Section 9: Footer */}
      <Footer config={weddingConfig} />
    </>
  );
}
