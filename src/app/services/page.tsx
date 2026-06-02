import React from 'react'

export const metadata = {
  title: 'Services - Conquer',
  description: 'Explore our full range of digital services: Web Design, Meta Ads, Google Ads, Video Editing, Graphic Design, and more.',
}

function ServicesPage() {
  const services = [
    {
      icon: '🌐',
      title: 'Web Design & Development',
      description: 'Custom websites and web apps built for performance, conversion, and user experience. From landing pages to e-commerce platforms.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'User-Focused'],
    },
    {
      icon: '📢',
      title: 'Meta Ads Management',
      description: 'Strategic Facebook and Instagram ad campaigns that reach your target audience and drive qualified leads and sales.',
      features: ['Audience Targeting', 'Creative Design', 'A/B Testing', 'ROI Focused'],
    },
    {
      icon: '🔍',
      title: 'Google Ads Management',
      description: 'Search and display campaigns that put your business in front of customers actively looking for your solutions.',
      features: ['Keyword Research', 'PPC Strategy', 'Bid Management', 'Performance Tracking'],
    },
    {
      icon: '🎬',
      title: 'Video Editing',
      description: 'Professional video editing for social media, promotional videos, product demos, and brand storytelling.',
      features: ['Social Media Reels', 'Product Videos', 'Animation', 'Color Grading'],
    },
    {
      icon: '🎨',
      title: 'Graphic Design',
      description: 'Stunning visuals that capture your brand\'s essence and communicate your message clearly to your audience.',
      features: ['Logo Design', 'Branding', 'Social Media Graphics', 'Marketing Materials'],
    },
    {
      icon: '🏆',
      title: 'Brand Building',
      description: 'Complete brand identity development from strategy to visual design, positioning your business for long-term success.',
      features: ['Brand Strategy', 'Logo Design', 'Style Guide', 'Brand Voice'],
    },
    {
      icon: '📲',
      title: 'Social Media Management',
      description: 'Content creation, posting, and community engagement to build a strong presence across all social platforms.',
      features: ['Content Calendar', 'Posting & Scheduling', 'Community Management', 'Analytics'],
    },
    {
      icon: '📸',
      title: 'Product Photography',
      description: 'Professional product photography that showcases your products in the best light for e-commerce and marketing.',
      features: ['Product Shoots', 'Lifestyle Photography', 'Post-Processing', 'Delivery Files'],
    },
  ]

  const process = [
    { step: '01', title: 'Discovery', description: 'We understand your business, goals, and target audience.' },
    { step: '02', title: 'Strategy', description: 'We develop a customized strategy aligned with your objectives.' },
    { step: '03', title: 'Execution', description: 'Our team brings the strategy to life with precision and creativity.' },
    { step: '04', title: 'Optimization', description: 'We continuously monitor and improve for maximum results.' },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Our Services
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            A complete suite of digital services to build, market, and grow your brand. Everything you need, all in one place.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8'>
            {services.map((service, i) => (
              <div
                key={i}
                className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-all duration-300 hover:bg-white/[0.02]'
              >
                <div className='text-5xl mb-4'>{service.icon}</div>
                <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className='flex flex-wrap gap-2'>
                  {service.features.map((feature, j) => (
                    <span
                      key={j}
                      className="font-['Inter-regular'] text-white/40 text-xs md:text-sm px-3 py-1 rounded-full bg-white/5 border border-white/10"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-6xl mx-auto'>
          <div className='mb-16 md:mb-20'>
            <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight">
              Our Work<br/><span className='text-white/40'>Process</span>
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
            {process.map((item, i) => (
              <div key={i} className='flex flex-col'>
                <div className='mb-4'>
                  <span className="font-['c'] text-4xl md:text-5xl text-white/20 tracking-tight">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/50 text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
                {i < process.length - 1 && (
                  <div className='w-full h-px bg-gradient-to-r from-white/20 to-transparent mt-6 md:hidden' />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-5xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight mb-10 md:mb-14">
            Why Choose<br/><span className='text-white/40'>Conquer</span>
          </h2>

          <div className='space-y-6 md:space-y-8 max-w-3xl'>
            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  All-in-One Agency
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  No need to hire multiple vendors. We handle everything from strategy to execution under one roof.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Results-Driven Approach
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  Every project is focused on delivering measurable results that impact your bottom line.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Fast Delivery
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  No delays. We commit to timelines and deliver quality work on schedule, every time.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Direct Communication
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  Talk directly to our team. No gatekeepers, no confusion, just clear and honest communication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='relative w-full bg-black py-16 md:py-24 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-3xl mx-auto text-center'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Ready to Get Started?
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            Let's discuss which services are right for your business and create a plan that drives results.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Schedule a Call
          </a>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
