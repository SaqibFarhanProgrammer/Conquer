import React from 'react'
import Link from 'next/link'

const services = [
  'Web Development',
  'Meta Ads Management',
  'Google Ads Management',
  'Video Editing',
  'Graphic Design',
  'Social Media Management',
  'Brand Building',
  'Product Photography',
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Portfolio', href: '/work' },
  { label: 'Our Policy', href: '/policy' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Request a Quote', href: '/contact' },
]

const weDo = [
  '🌐 Web Design',
  '📢 Meta Ads',
  '🔍 Google Ads',
  '🎬 Video Editing',
  '🎨 Graphic Design',
  '🏆 Brand Building',
  '📲 Social Media',
  '📸 Product Photography',
  '✨ Visual Branding',
]

function Footer() {
  return (
    <footer className="relative w-full bg-black border-t border-white/[0.06]">
      
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="font-['c'] text-white text-2xl tracking-tight block mb-4">
              Conquer
            </Link>
            <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed max-w-xs">
              Full-service digital agency. We build brands, run campaigns, create content, and develop products — everything your business needs, under one roof.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h4 className="font-['Inter'] text-white text-xs tracking-[0.15em] uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, i) => (
                <li key={i}>
                  <span className="font-['Inter-regular'] text-white/40 text-sm hover:text-white/70 transition-colors duration-300 cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h4 className="font-['Inter'] text-white text-xs tracking-[0.15em] uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link 
                    href={link.href}
                    className="font-['Inter-regular'] text-white/40 text-sm hover:text-white/70 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="font-['Inter'] text-white text-xs tracking-[0.15em] uppercase mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-white/40 text-sm mt-0.5">💬</span>
                <div>
                  <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-wide uppercase block">WhatsApp</span>
                  <span className="font-['Inter-regular'] text-white/60 text-sm">+92 3XX XXX XXXX</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/40 text-sm mt-0.5">✉️</span>
                <div>
                  <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-wide uppercase block">Email</span>
                  <a href="mailto:support@conquer-360.com" className="font-['Inter-regular'] text-white/60 text-sm hover:text-white transition-colors duration-300">
                    support@conquer-360.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/40 text-sm mt-0.5">🕐</span>
                <div>
                  <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-wide uppercase block">Working Hours</span>
                  <span className="font-['Inter-regular'] text-white/60 text-sm">Mon – Sat · 10AM – 7PM PKT</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* We Do Tags */}
        <div className="mt-16 md:mt-20 pt-10 border-t border-white/[0.06]">
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <span className="font-['Inter-regular'] text-white/20 text-[10px] tracking-[0.15em] uppercase mr-2">
              We do
            </span>
            {weDo.map((item, i) => (
              <span 
                key={i}
                className="px-3 py-1.5 rounded-full border border-white/[0.08] font-['Inter-regular'] text-white/40 text-[11px] tracking-wide"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="font-['Inter-regular'] text-white/20 text-[11px] tracking-wide">
            © 2026 Conquer. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a href="#privacy" className="font-['Inter-regular'] text-white/20 text-[11px] tracking-wide hover:text-white/50 transition-colors duration-300">
              Privacy
            </a>
            <a href="#refund" className="font-['Inter-regular'] text-white/20 text-[11px] tracking-wide hover:text-white/50 transition-colors duration-300">
              Refund Policy
            </a>
          </div>

        </div>
      </div>

    </footer>
  )
}

export default Footer