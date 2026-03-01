'use client';

import { useEffect, useRef, useState } from 'react';

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filters = ['all', 'classrooms', 'activities', 'events', 'facilities'];

  const galleryItems = [
    { category: 'classrooms', title: 'Bright Learning Spaces', color: 'from-gold-200 to-gold-300' },
    { category: 'activities', title: 'Art & Craft Sessions', color: 'from-pink-200 to-rose-300' },
    { category: 'facilities', title: 'Safe Play Areas', color: 'from-green-200 to-emerald-300' },
    { category: 'events', title: 'Annual Day Celebrations', color: 'from-purple-200 to-violet-300' },
    { category: 'classrooms', title: 'Reading Corner', color: 'from-blue-200 to-cyan-300' },
    { category: 'activities', title: 'Music & Dance', color: 'from-orange-200 to-amber-300' },
    { category: 'facilities', title: 'Outdoor Garden', color: 'from-teal-200 to-green-300' },
    { category: 'events', title: 'Sports Day Fun', color: 'from-red-200 to-rose-300' },
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cream-100 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cream-100 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-semibold tracking-widest uppercase text-sm">Gallery</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-royal-800 mt-4 mb-6">
            A Glimpse Into Our
            <span className="text-gradient-gold"> World</span>
          </h2>
          <div className="golden-line w-24 mx-auto mb-6"></div>
          <p className="text-royal-600 max-w-2xl mx-auto text-lg">
            Explore our vibrant spaces, engaging activities, and joyful moments that make 
            Mr. Little a special place for little ones.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium capitalize transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gold-500 text-white shadow-gold'
                  : 'bg-gold-100 text-gold-700 hover:bg-gold-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="reveal group relative aspect-square rounded-2xl overflow-hidden shadow-soft card-hover cursor-pointer"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Placeholder gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-gold-300 text-sm uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h4 className="text-white font-serif text-xl font-bold">
                  {item.title}
                </h4>
              </div>

              {/* Icon overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12 reveal">
          <button className="inline-flex items-center space-x-2 px-8 py-3 border-2 border-gold-400 text-gold-600 rounded-full font-semibold hover:bg-gold-50 transition-colors">
            <span>View Full Gallery</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
