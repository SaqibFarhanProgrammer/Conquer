import React from 'react'

export const metadata = {
  title: 'Portfolio - Conquer',
  description: 'Explore our portfolio of successful projects across web design, branding, ads, video editing, and more.',
}

function WorkPage() {
  const webProjects = [
    {
      id: 1,
      title: 'E-commerce Koofies',
      category: 'Website Development',
      platform: 'Shopify',
      region: 'Pakistan',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/screencapture-al-siraat-2026-05-17-23_42_52-scaled.png',
    },
    {
      id: 2,
      title: 'E-commerce Apparel',
      category: 'Website Development',
      platform: 'Shopify',
      region: 'USA',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/screencapture-loveyouforfree-shop-2026-05-17-23_36_53-scaled.png',
    },
    {
      id: 3,
      title: 'E-commerce Pet Supplies',
      category: 'Website Development',
      platform: 'Woocommerce',
      region: 'Canada',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/screencapture-kc-mart-2026-05-17-23_22_53.png',
    },
    {
      id: 4,
      title: 'Sign Board Service',
      category: 'Website Development',
      platform: 'WordPress',
      region: 'Canada',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/screencapture-creative-signs-ca-2026-05-17-23_29_56.png',
    },
  ]

  const adProjects = [
    {
      id: 5,
      title: 'E-book Campaign',
      category: 'Meta Ads',
      platform: 'Facebook & Instagram',
      region: 'USA',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/1763922735046.jpg',
    },
    {
      id: 6,
      title: 'E-commerce Apparel',
      category: 'Google Ads',
      platform: 'Google PPC',
      region: 'USA',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/image.png',
    },
    {
      id: 7,
      title: 'BBQ Grill Cleaning',
      category: 'Google Ads',
      platform: 'Google PPC',
      region: 'Canada',
      image: 'http://conquer-360.com/wp-content/uploads/2026/05/Screenshot-2026-05-17-230809.png',
    },
  ]

  const categories = [
    { icon: '🌐', name: 'Web Design', count: 4 },
    { icon: '🎨', name: 'Branding', count: 8 },
    { icon: '📢', name: 'Meta Ads', count: 12 },
    { icon: '🔍', name: 'Google Ads', count: 10 },
    { icon: '🎬', name: 'Video Editing', count: 6 },
    { icon: '📸', name: 'Graphic Design', count: 15 },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Our Work
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            Real projects. Real results. A showcase of brands we've built, campaigns we've scaled, and digital experiences we've crafted.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className='relative w-full bg-black py-12 md:py-16 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6'>
            {categories.map((cat, i) => (
              <div
                key={i}
                className='p-4 md:p-6 rounded-xl border border-white/[0.06] hover:border-white/20 transition-all duration-300 text-center hover:bg-white/[0.02] cursor-pointer'
              >
                <div className='text-3xl md:text-4xl mb-2'>{cat.icon}</div>
                <h3 className="font-['Inter-regular'] text-white text-xs md:text-sm tracking-tight mb-1">
                  {cat.name}
                </h3>
                <p className="font-['Inter-regular'] text-white/40 text-[10px] md:text-xs">
                  {cat.count} projects
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Web Projects Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-b border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-12 md:mb-16">
            🌐 Website Development
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8'>
            {webProjects.map((project) => (
              <a
                key={project.id}
                href="#"
                className='group relative w-full aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden'
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className='absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                />
                <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-black/30 to-transparent' />

                <div className='absolute bottom-0 left-0 w-full p-6 md:p-8'>
                  <h3 className="font-['c'] text-white text-2xl md:text-3xl tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <div className='flex flex-wrap gap-2 items-center'>
                    <span className="font-['Inter-regular'] text-white/60 text-xs md:text-sm">
                      {project.category}
                    </span>
                    <span className="font-['Inter-regular'] text-white/40 text-xs">
                      • {project.platform}
                    </span>
                    <span className="font-['Inter-regular'] text-white/40 text-xs">
                      • {project.region}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Campaigns Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-b border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-12 md:mb-16">
            📢 Ad Campaigns
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
            {adProjects.map((project) => (
              <a
                key={project.id}
                href="#"
                className='group relative w-full aspect-[4/3] rounded-2xl overflow-hidden'
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className='absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                />
                <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-black/30 to-transparent' />

                <div className='absolute bottom-0 left-0 w-full p-6 md:p-8'>
                  <h3 className="font-['c'] text-white text-xl md:text-2xl tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <div className='flex flex-wrap gap-2 items-center'>
                    <span className="font-['Inter-regular'] text-white/60 text-xs md:text-sm">
                      {project.category}
                    </span>
                    <span className="font-['Inter-regular'] text-white/40 text-xs">
                      • {project.platform}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* More Services Grid */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10'>
            {[
              { icon: '🎬', title: 'Video Editing', desc: 'Project Title Here', client: 'Client Name', tags: ['Reels', 'Brand Film'] },
              { icon: '🎨', title: 'Graphic Design', desc: 'Project Title Here', client: 'Client Name', tags: ['Social Creatives', 'Packaging'] },
              { icon: '🏆', title: 'Branding', desc: 'Project Title Here', client: 'Client Name', tags: ['Logo', 'Brand Kit'] },
            ].map((service, i) => (
              <a
                key={i}
                href="#"
                className='group relative aspect-[3/4] rounded-2xl overflow-hidden'
              >
                <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-white/0 rounded-2xl border border-white/[0.06] group-hover:border-white/20 transition-colors duration-300' />

                <div className='relative w-full h-full flex flex-col items-center justify-center p-8 text-center'>
                  <div className='text-6xl mb-6'>{service.icon}</div>
                  <h3 className="font-['Inter'] text-white text-2xl tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="font-['Inter-regular'] text-white/50 text-sm mb-6">
                    {service.desc}<br/>
                    <span className='text-white/40'>Client: {service.client}</span>
                  </p>
                  <div className='flex flex-wrap gap-2 justify-center'>
                    {service.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="font-['Inter-regular'] text-white/40 text-xs px-3 py-1 rounded-full border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='relative w-full bg-black py-16 md:py-24 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-3xl mx-auto text-center'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Like What You See?
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            Let's build something unforgettable together. Tell us about your project and we'll get back within 24 hours.
          </p>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Start Your Project
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white font-['Inter'] text-sm tracking-wide rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
            >
              Learn About Conquer
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WorkPage
