'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      
      const decorElements = heroRef.current.querySelectorAll('.parallax-element');
      decorElements.forEach((el, index) => {
        const speed = (index + 1) * 0.5;
        (el as HTMLElement).style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pattern-overlay"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Golden circles */}
        <div className="parallax-element absolute top-20 left-10 w-32 h-32 rounded-full bg-gold-200/40 blur-2xl float-animation" />
        <div className="parallax-element absolute top-40 right-20 w-48 h-48 rounded-full bg-gold-300/30 blur-3xl float-animation" style={{ animationDelay: '2s' }} />
        <div className="parallax-element absolute bottom-32 left-1/4 w-40 h-40 rounded-full bg-gold-400/20 blur-2xl float-animation" style={{ animationDelay: '4s' }} />
        
        {/* Stars/sparkles */}
        <svg className="parallax-element absolute top-1/4 right-1/4 w-8 h-8 text-gold-400 float-animation" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
        <svg className="parallax-element absolute bottom-1/4 left-1/3 w-6 h-6 text-gold-300 float-animation" style={{ animationDelay: '1s' }} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-gold-100 px-4 py-2 rounded-full mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-gold-500 rounded-full animate-pulse"></span>
          <span className="text-gold-700 font-medium text-sm">Welcome to Excellence in Early Education</span>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
          <span className="text-royal-800">Where Little</span>
          <br />
          <span className="text-gradient-gold">Dreams Begin</span>
        </h1>

        {/* Subheading */}
        <p className="text-royal-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          At <span className="text-gold-600 font-semibold">Mr. Little</span>, we nurture young minds with love, 
          creativity, and the finest early childhood education in India.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Link
            href="#contact"
            className="btn-gold px-8 py-4 rounded-full text-white font-semibold text-lg shadow-gold hover:shadow-gold-lg transition-all duration-300 flex items-center space-x-2"
          >
            <span>Schedule a Visit</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="#about"
            className="px-8 py-4 rounded-full border-2 border-gold-400 text-gold-600 font-semibold text-lg hover:bg-gold-50 transition-all duration-300 flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Watch Video</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          {[
            { number: '500+', label: 'Happy Students' },
            { number: '15+', label: 'Years Experience' },
            { number: '50+', label: 'Expert Teachers' },
            { number: '100%', label: 'Parent Satisfaction' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-serif text-3xl md:text-4xl font-bold text-gradient-gold">
                {stat.number}
              </div>
              <div className="text-royal-600 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-gold-400 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gold-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
