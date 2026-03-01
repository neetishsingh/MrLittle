'use client';

import { useEffect, useRef, useState } from 'react';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    email: '',
    phone: '',
    program: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      title: 'Visit Us',
      details: ['123 Education Lane', 'Koramangala, Bangalore', 'Karnataka 560034'],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      ),
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 80 2345 6789', 'Mon-Sat: 8AM - 6PM'],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
      title: 'Email Us',
      details: ['admissions@mrlittle.in', 'info@mrlittle.in', 'Response within 24 hours'],
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold-100 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-semibold tracking-widest uppercase text-sm">Contact Us</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-royal-800 mt-4 mb-6">
            Begin Your Child&apos;s
            <span className="text-gradient-gold"> Journey</span>
          </h2>
          <div className="golden-line w-24 mx-auto mb-6"></div>
          <p className="text-royal-600 max-w-2xl mx-auto text-lg">
            Schedule a visit or enroll today. Our admissions team is ready to answer 
            all your questions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="reveal">
            <div className="bg-white rounded-3xl shadow-gold-lg p-8 md:p-10">
              <h3 className="font-serif text-2xl font-bold text-royal-800 mb-6">
                Enrollment Inquiry
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-royal-700 font-medium mb-2">Parent&apos;s Name *</label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-royal-700 font-medium mb-2">Child&apos;s Name *</label>
                    <input
                      type="text"
                      name="childName"
                      required
                      value={formData.childName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50"
                      placeholder="Child's name"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-royal-700 font-medium mb-2">Child&apos;s Age *</label>
                    <select
                      name="childAge"
                      required
                      value={formData.childAge}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50"
                    >
                      <option value="">Select age</option>
                      <option value="6m-1y">6 months - 1 year</option>
                      <option value="1-2y">1 - 2 years</option>
                      <option value="2-3y">2 - 3 years</option>
                      <option value="3-4y">3 - 4 years</option>
                      <option value="4-5y">4 - 5 years</option>
                      <option value="5-6y">5 - 6 years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-royal-700 font-medium mb-2">Program Interest</label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50"
                    >
                      <option value="">Select program</option>
                      <option value="playgroup">Playgroup</option>
                      <option value="nursery">Nursery</option>
                      <option value="junior-kg">Junior KG</option>
                      <option value="senior-kg">Senior KG</option>
                      <option value="daycare">Day Care</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-royal-700 font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-royal-700 font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-royal-700 font-medium mb-2">Message (Optional)</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gold-200 focus:border-gold-400 focus:outline-none transition-colors bg-cream-50 resize-none"
                    placeholder="Any specific questions or requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-gold py-4 rounded-xl text-white font-semibold text-lg shadow-gold hover:shadow-gold-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Submit Inquiry</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8 reveal">
            {/* Contact cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-gold-50 to-cream-100 rounded-2xl p-6 flex items-start space-x-4 card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-white flex-shrink-0 shadow-gold">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-royal-800 mb-2">
                      {info.title}
                    </h4>
                    {info.details.map((detail, dIndex) => (
                      <p key={dIndex} className="text-royal-600 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="bg-gradient-to-br from-gold-100 to-gold-200 rounded-3xl h-72 flex items-center justify-center shadow-soft overflow-hidden">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/80 flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                  </svg>
                </div>
                <p className="text-gold-700 font-semibold">Interactive Map</p>
                <p className="text-gold-600 text-sm">Click to get directions</p>
              </div>
            </div>

            {/* Working hours */}
            <div className="bg-white rounded-2xl shadow-soft p-6 border border-gold-100">
              <h4 className="font-serif text-lg font-bold text-royal-800 mb-4 flex items-center space-x-2">
                <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Working Hours</span>
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between text-royal-600">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-royal-600">
                  <span>Saturday</span>
                  <span className="font-semibold">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between text-royal-500">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
