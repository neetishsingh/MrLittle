'use client';

import { useEffect, useRef } from 'react';

export default function Programs() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const programs = [
    {
      title: 'Playgroup',
      age: '1.5 - 2.5 Years',
      icon: '🧸',
      color: 'from-pink-400 to-rose-500',
      description: 'Sensory exploration, basic motor skills, and social introduction through guided play.',
      features: ['Sensory Play', 'Music & Movement', 'Story Time', 'Art Exploration'],
    },
    {
      title: 'Nursery',
      age: '2.5 - 3.5 Years',
      icon: '🎨',
      color: 'from-purple-400 to-violet-500',
      description: 'Building foundational skills in language, numbers, and creative expression.',
      features: ['Pre-Reading', 'Basic Numbers', 'Creative Arts', 'Social Skills'],
    },
    {
      title: 'Junior KG',
      age: '3.5 - 4.5 Years',
      icon: '📚',
      color: 'from-blue-400 to-cyan-500',
      description: 'Structured learning with focus on literacy, numeracy, and cognitive development.',
      features: ['Phonics', 'Math Concepts', 'Science Discovery', 'Hindi Introduction'],
    },
    {
      title: 'Senior KG',
      age: '4.5 - 5.5 Years',
      icon: '🎓',
      color: 'from-gold-400 to-amber-500',
      description: 'School readiness program preparing children for primary education.',
      features: ['Reading & Writing', 'Advanced Math', 'Computer Basics', 'Life Skills'],
    },
    {
      title: 'Day Care',
      age: '6 Months - 6 Years',
      icon: '🏠',
      color: 'from-green-400 to-emerald-500',
      description: 'Safe, nurturing extended care with educational activities and proper meals.',
      features: ['Flexible Hours', 'Nutritious Meals', 'Rest Time', 'Evening Activities'],
    },
    {
      title: 'Summer Camp',
      age: '2 - 8 Years',
      icon: '☀️',
      color: 'from-orange-400 to-yellow-500',
      description: 'Fun-filled summer programs with sports, arts, and adventure activities.',
      features: ['Sports & Games', 'Swimming', 'Art Workshops', 'Field Trips'],
    },
  ];

  return (
    <section id="programs" ref={sectionRef} className="py-24 bg-cream-100 pattern-overlay relative">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-24 h-24 rounded-full bg-gold-200/40 blur-2xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-gold-300/30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-semibold tracking-widest uppercase text-sm">Our Programs</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-royal-800 mt-4 mb-6">
            Programs Designed for
            <span className="text-gradient-gold"> Every Stage</span>
          </h2>
          <div className="golden-line w-24 mx-auto mb-6"></div>
          <p className="text-royal-600 max-w-2xl mx-auto text-lg">
            Age-appropriate curriculum that grows with your child, fostering development 
            at every milestone.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="reveal bg-white rounded-3xl overflow-hidden shadow-soft card-hover group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${program.color} p-6 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <span className="text-4xl">{program.icon}</span>
                    <h3 className="font-serif text-2xl font-bold text-white mt-2">
                      {program.title}
                    </h3>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-white font-semibold text-sm">{program.age}</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="text-royal-600 mb-4">{program.description}</p>
                
                {/* Features */}
                <div className="space-y-2">
                  {program.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center space-x-2">
                      <div className="w-5 h-5 rounded-full bg-gold-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-royal-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Learn More Link */}
                <div className="mt-6 pt-4 border-t border-gold-100">
                  <button className="flex items-center space-x-2 text-gold-600 font-semibold group-hover:text-gold-700 transition-colors">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center reveal">
          <div className="bg-gradient-to-r from-gold-400 to-gold-500 rounded-3xl p-8 md:p-12 shadow-gold-lg">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
              Not Sure Which Program is Right?
            </h3>
            <p className="text-gold-100 mb-6 max-w-xl mx-auto">
              Schedule a free consultation with our education experts to find the perfect fit for your child.
            </p>
            <button className="bg-white text-gold-600 px-8 py-3 rounded-full font-semibold hover:bg-gold-50 transition-colors shadow-lg">
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
