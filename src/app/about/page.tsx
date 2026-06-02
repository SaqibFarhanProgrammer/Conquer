import React from 'react'

export const metadata = {
  title: 'About Us - Conquer',
  description: 'Learn about Conquer, our team of creative strategists, performance marketers, and digital builders.',
}

function AboutPage() {
  const stats = [
    { number: '150+', label: 'Projects Delivered' },
    { number: '50+', label: 'Websites Built' },
    { number: '100+', label: 'Brands Worked With' },
    { number: '98%', label: 'Client Satisfaction' },
  ]

  const values = [
    {
      icon: '🎯',
      title: 'Results First',
      description: 'Every decision we make is driven by one thing — results for your business. We don\'t chase vanity metrics. We chase growth, conversions, and revenue that actually moves the needle for you.',
    },
    {
      icon: '🚀',
      title: 'Fast Turnaround',
      description: 'No delays, no excuses — just delivery',
    },
    {
      icon: '📊',
      title: 'Data-Backed Strategy',
      description: 'Every move is backed by real numbers',
    },
    {
      icon: '🎨',
      title: 'In-House Creative Team',
      description: 'Design, video, content — all under one roof',
    },
    {
      icon: '💬',
      title: 'Direct Communication',
      description: 'No middlemen — talk to the team directly',
    },
  ]

  const team = [
    {
      name: 'Maaz Khan',
      role: 'Creative Head',
      image: 'http://crochetbynimsim.com/wp-content/uploads/2026/02/606932870_18087566393064899_4398718236304153375_n.jpg',
    },
    {
      name: 'Muhammad Shakeeb',
      role: 'Web & App Developer',
      image: 'https://via.placeholder.com/200',
    },
    {
      name: 'Mehrooz Khan',
      role: 'Ads Specialist',
      image: 'https://media.licdn.com/dms/image/v2/D4D03AQF2xuA00eS3aw/profile-displayphoto-scale_100_100/B4DZ3EH9uMJwAc-/0/1777111918636?e=1780531200&v=beta&t=GmrySqVYyRcpK4wZFMXuk7ejXBsOdtDi7ePxLq1BJYM',
    },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-screen flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Who Are We
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl mb-6">
            We Help Brands Dominate the Digital Space — and <span className='text-white'>Conquer</span> Their Market.
          </p>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed max-w-3xl">
            At Conquer, we are a team of creative strategists, performance marketers, and digital builders who work with one goal — your growth. From building your brand identity from scratch to running campaigns that actually convert, we handle it all under one roof.
          </p>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed max-w-3xl mt-6">
            We don't believe in generic solutions. Every brand is different and deserves a strategy built for them. That's why our clients don't just see results — they feel the difference.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12'>
            {stats.map((stat, i) => (
              <div key={i} className='flex flex-col gap-2'>
                <h3 className="font-['Inter'] text-white text-3xl md:text-4xl tracking-tight">
                  {stat.number}
                </h3>
                <p className="font-['Inter-regular'] text-white/50 text-xs md:text-sm tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-6xl mx-auto'>
          <div className='mb-16 md:mb-20'>
            <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight">
              Values We<br/><span className='text-white/40'>Believe In</span>
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12'>
            {values.map((value, i) => (
              <div key={i} className='p-6 md:p-8 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'>
                <div className='text-4xl mb-4'>{value.icon}</div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-3">
                  {value.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/50 text-sm md:text-base leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Execution Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-5xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight mb-10 md:mb-14">
            Our Edge Lies in<br/><span className='text-white/40'>Execution</span>
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed max-w-3xl mb-6">
            A lot of agencies talk strategy. We execute it. From the first brief to the final delivery, our team is hands-on, accountable, and obsessed with making things work. That's what sets us apart.
          </p>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed max-w-3xl">
            We combine creative thinking with data-driven decisions — so your brand not only looks great but actually grows.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-6xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight mb-16 md:mb-20">
            Meet the<br/><span className='text-white/40'>People Behind the Work</span>
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8'>
            {team.map((member, i) => (
              <div key={i} className='flex flex-col items-center text-center'>
                <img
                  src={member.image}
                  alt={member.name}
                  className='w-40 h-40 md:w-48 md:h-48 rounded-2xl object-cover mb-6 border border-white/[0.06]'
                />
                <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-1">
                  {member.name}
                </h3>
                <p className="font-['Inter-regular'] text-white/50 text-sm md:text-base tracking-wide">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='relative w-full bg-black py-16 md:py-24 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-3xl mx-auto text-center'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Ready to Work Together?
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            Let's build something unforgettable. Tell us about your project and we'll get back within 24 hours.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
