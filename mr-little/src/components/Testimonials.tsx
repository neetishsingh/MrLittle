'use client';

import { useEffect, useRef, useState } from 'react';

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Mother of Aarav, 4 years',
      location: 'Mumbai',
      content: 'Mr. Little has been a blessing for our family. The teachers are incredibly caring, and I&apos;ve seen remarkable growth in Aarav&apos;s confidence and social skills. The golden environment truly feels premium!',
      rating: 5,
    },
    {
      name: 'Rajesh & Meena Patel',
      role: 'Parents of Ananya, 3 years',
      location: 'Delhi',
      content: 'We researched many preschools before choosing Mr. Little. The curriculum is thoughtfully designed, and the facilities are top-notch. Our daughter loves going to school every day!',
      rating: 5,
    },
    {
      name: 'Dr. Kavitha Reddy',
      role: 'Mother of Arjun, 5 years',
      location: 'Bangalore',
      content: 'As a pediatrician, I&apos;m particular about my child&apos;s early education. Mr. Little exceeds expectations with their holistic approach. The blend of academics and creative activities is perfect.',
      rating: 5,
    },
    {
      name: 'Amit & Sonia Gupta',
      role: 'Parents of twins Kiara & Kian, 3 years',
      location: 'Hyderabad',
      content: 'Managing twins is challenging, but Mr. Little made our journey easier. The staff&apos;s patience and dedication are commendable. Both our children have flourished here!',
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-gradient-to-b from-cream-100 to-gold-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-gold-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-300/20 rounded-full blur-3xl" />

      {/* Quote decorations */}
      <svg className="absolute top-20 left-10 w-24 h-24 text-gold-200/50" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
      </svg>
      <svg className="absolute bottom-20 right-10 w-24 h-24 text-gold-200/50 rotate-180" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-semibold tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-royal-800 mt-4 mb-6">
            What Parents
            <span className="text-gradient-gold"> Say</span>
          </h2>
          <div className="golden-line w-24 mx-auto mb-6"></div>
          <p className="text-royal-600 max-w-2xl mx-auto text-lg">
            Join thousands of happy families who have entrusted us with their child&apos;s 
            early education journey.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="reveal">
          <div className="relative max-w-4xl mx-auto">
            {/* Main testimonial card */}
            <div className="bg-white rounded-3xl shadow-gold-lg p-8 md:p-12 relative overflow-hidden">
              {/* Golden accent */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />
              
              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-center mb-8">
                <p className="text-royal-700 text-lg md:text-xl leading-relaxed italic">
                  &ldquo;{testimonials[activeIndex].content}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 flex items-center justify-center mb-4 shadow-gold">
                  <span className="text-white font-bold text-xl">
                    {testimonials[activeIndex].name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-serif text-xl font-bold text-royal-800">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-gold-600 font-medium">{testimonials[activeIndex].role}</p>
                <p className="text-royal-500 text-sm flex items-center space-x-1 mt-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{testimonials[activeIndex].location}</span>
                </p>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center space-x-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-8 bg-gold-500'
                      : 'bg-gold-200 hover:bg-gold-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 reveal">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '1000+', label: 'Happy Families' },
              { number: '4.9/5', label: 'Parent Rating' },
              { number: '98%', label: 'Referral Rate' },
              { number: '15+', label: 'Years of Trust' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-3xl font-bold text-gradient-gold">
                  {stat.number}
                </div>
                <div className="text-royal-600 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
