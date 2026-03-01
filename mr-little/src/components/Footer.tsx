import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const programs = [
    { name: 'Playgroup', href: '#programs' },
    { name: 'Nursery', href: '#programs' },
    { name: 'Junior KG', href: '#programs' },
    { name: 'Senior KG', href: '#programs' },
    { name: 'Day Care', href: '#programs' },
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z"/>
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.65.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07c-4.35.2-6.78,2.62-7,7C0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.36,2.62,6.78,7,7C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.35-.2,6.78-2.62,7-7C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-7-7C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z"/>
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.5,6.19a3.02,3.02,0,0,0-2.12-2.14C19.54,3.5,12,3.5,12,3.5s-7.54,0-9.38.55A3.02,3.02,0,0,0,.5,6.19,31.66,31.66,0,0,0,0,12a31.66,31.66,0,0,0,.5,5.81,3.02,3.02,0,0,0,2.12,2.14c1.84.55,9.38.55,9.38.55s7.54,0,9.38-.55a3.02,3.02,0,0,0,2.12-2.14A31.66,31.66,0,0,0,24,12,31.66,31.66,0,0,0,23.5,6.19ZM9.55,15.57V8.43L15.82,12,9.55,15.57Z"/>
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.47,14.38c-.29-.14-1.72-.85-1.99-.95-.27-.1-.46-.14-.66.14-.2.29-.77.95-.94,1.14-.17.2-.34.22-.63.07a7.94,7.94,0,0,1-2.34-1.44,8.73,8.73,0,0,1-1.62-2.02c-.17-.29,0-.44.13-.59.13-.13.29-.34.44-.51.14-.17.19-.29.29-.49.1-.2.05-.37-.02-.51-.07-.14-.66-1.59-.9-2.18-.24-.57-.48-.5-.66-.51-.17,0-.37,0-.57,0a1.07,1.07,0,0,0-.78.37A3.29,3.29,0,0,0,6.2,9.22a5.7,5.7,0,0,0,1.2,3.04,13.05,13.05,0,0,0,5.01,4.43,5.85,5.85,0,0,0,1.86.69,4.44,4.44,0,0,0,2.04-.13,3.02,3.02,0,0,0,1.98-1.39,2.45,2.45,0,0,0,.17-1.39C18.38,14.46,18.19,14.39,17.47,14.38ZM12.05,21.5A9.47,9.47,0,0,1,7,20.18l-.36-.21L2.91,20.9l.95-3.47-.24-.38A9.52,9.52,0,1,1,21.5,12,9.55,9.55,0,0,1,12.05,21.5ZM12.05,0A12,12,0,0,0,1.7,18.01L0,24l6.15-1.62A12,12,0,1,0,12.05,0Z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#1a1510] to-[#0d0a07] text-white relative overflow-hidden">
      {/* Golden top border with glow */}
      <div className="h-1.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400 shadow-[0_0_20px_rgba(212,175,55,0.5)]" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <Link href="/" className="inline-flex items-center space-x-3 mb-6 group">
              <div className="w-14 h-14 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)] group-hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] transition-all duration-300">
                <span className="text-white font-serif font-bold text-2xl sm:text-xl">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-xl font-bold text-gold-400 group-hover:text-gold-300 transition-colors">
                  Mr. Little
                </span>
                <span className="text-xs text-gold-300 tracking-widest uppercase">
                  Daycare & Preschool
                </span>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed text-sm sm:text-base max-w-sm mx-auto sm:mx-0">
              Nurturing young minds with love, creativity, and the finest early childhood 
              education since 2010.
            </p>
            {/* Social Links */}
            <div className="flex justify-center sm:justify-start space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.name}
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/10 backdrop-blur-sm border border-gold-500/30 hover:bg-gold-500 hover:border-gold-400 flex items-center justify-center text-gold-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-gold-400 mb-4 sm:mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 right-0 sm:right-auto sm:w-12 h-0.5 bg-gradient-to-r from-gold-400 to-transparent"></span>
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-gold-400 transition-all duration-300 flex items-center justify-center sm:justify-start space-x-2 group py-1"
                  >
                    <svg className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-sm sm:text-base">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-gold-400 mb-4 sm:mb-6 relative inline-block">
              Our Programs
              <span className="absolute -bottom-1 left-0 right-0 sm:right-auto sm:w-12 h-0.5 bg-gradient-to-r from-gold-400 to-transparent"></span>
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <Link
                    href={program.href}
                    className="text-gray-300 hover:text-gold-400 transition-all duration-300 flex items-center justify-center sm:justify-start space-x-2 group py-1"
                  >
                    <svg className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-sm sm:text-base">{program.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-gold-400 mb-4 sm:mb-6 relative inline-block">
              Stay Updated
              <span className="absolute -bottom-1 left-0 right-0 sm:right-auto sm:w-12 h-0.5 bg-gradient-to-r from-gold-400 to-transparent"></span>
            </h4>
            <p className="text-gray-300 mb-4 text-sm sm:text-base max-w-sm mx-auto sm:mx-0">
              Subscribe to our newsletter for updates and parenting tips.
            </p>
            <form className="space-y-3 max-w-sm mx-auto sm:mx-0">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-gold-500/30 text-white placeholder-gray-400 focus:border-gold-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-gold-400/20 transition-all duration-300"
              />
              <button
                type="submit"
                className="w-full btn-gold py-3 rounded-xl text-white font-semibold shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.5)] transition-all duration-300 active:scale-[0.98]"
              >
                Subscribe Now ✨
              </button>
            </form>
            
            {/* Contact Quick Info - Mobile */}
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-gold-500/20 lg:hidden">
              <div className="flex items-center justify-center space-x-2 text-gold-400 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <span className="font-semibold">+91 98765 43210</span>
              </div>
              <p className="text-gray-400 text-sm text-center">Mon-Sat: 8AM - 6PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-gold-500/20">
          <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
            <p className="text-gray-400 text-sm text-center sm:text-left order-2 sm:order-1">
              © {currentYear} <span className="text-gold-400">Mr. Little</span> Daycare & Preschool. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6 text-sm order-1 sm:order-2">
              <Link href="#" className="text-gray-400 hover:text-gold-400 transition-colors duration-300 hover:underline underline-offset-4">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-gold-400 transition-colors duration-300 hover:underline underline-offset-4">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-gold-400 transition-colors duration-300 hover:underline underline-offset-4">
                Sitemap
              </Link>
            </div>
          </div>
          <div className="text-center mt-6 sm:mt-8">
            <p className="text-gray-500 text-xs sm:text-sm">
              Made with <span className="text-gold-400 animate-pulse">💛</span> for little dreamers in India
            </p>
          </div>
        </div>
      </div>
      
      {/* Floating WhatsApp Button - Mobile */}
      <a 
        href="https://wa.me/919876543210" 
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 z-50 sm:hidden"
        aria-label="Contact on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.47,14.38c-.29-.14-1.72-.85-1.99-.95-.27-.1-.46-.14-.66.14-.2.29-.77.95-.94,1.14-.17.2-.34.22-.63.07a7.94,7.94,0,0,1-2.34-1.44,8.73,8.73,0,0,1-1.62-2.02c-.17-.29,0-.44.13-.59.13-.13.29-.34.44-.51.14-.17.19-.29.29-.49.1-.2.05-.37-.02-.51-.07-.14-.66-1.59-.9-2.18-.24-.57-.48-.5-.66-.51-.17,0-.37,0-.57,0a1.07,1.07,0,0,0-.78.37A3.29,3.29,0,0,0,6.2,9.22a5.7,5.7,0,0,0,1.2,3.04,13.05,13.05,0,0,0,5.01,4.43,5.85,5.85,0,0,0,1.86.69,4.44,4.44,0,0,0,2.04-.13,3.02,3.02,0,0,0,1.98-1.39,2.45,2.45,0,0,0,.17-1.39C18.38,14.46,18.19,14.39,17.47,14.38ZM12.05,21.5A9.47,9.47,0,0,1,7,20.18l-.36-.21L2.91,20.9l.95-3.47-.24-.38A9.52,9.52,0,1,1,21.5,12,9.55,9.55,0,0,1,12.05,21.5ZM12.05,0A12,12,0,0,0,1.7,18.01L0,24l6.15-1.62A12,12,0,1,0,12.05,0Z"/>
        </svg>
      </a>
    </footer>
  );
}
