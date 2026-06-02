import React from 'react'

export const metadata = {
  title: 'Experience - Conquer',
  description: 'Our journey of growth, achievements, and the experience we bring to every project.',
}

function ExperiencePage() {
  const timeline = [
    {
      year: '2023',
      title: 'Conquer Founded',
      description: 'Started with a vision to help brands dominate the digital space. Small team, big ambitions.',
    },
    {
      year: '2024',
      title: '50+ Websites Delivered',
      description: 'Reached a milestone of building 50 professional websites across different industries.',
    },
    {
      year: '2024',
      title: '100+ Brands Worked With',
      description: 'Expanded to serve over 100 brands from Pakistan, USA, and Canada.',
    },
    {
      year: '2025',
      title: '98% Client Satisfaction',
      description: 'Achieved industry-leading client satisfaction rates through consistent quality and service.',
    },
    {
      year: '2026',
      title: '150+ Projects Completed',
      description: 'Scaled to deliver 150+ successful projects across all service categories.',
    },
    {
      year: 'Now',
      title: 'Full-Service Digital Agency',
      description: 'A complete digital agency handling design, development, marketing, content, and more.',
    },
  ]

  const achievements = [
    { icon: '🏆', number: '150+', label: 'Projects Delivered' },
    { icon: '🌍', number: '3', label: 'Countries Served' },
    { icon: '💼', number: '100+', label: 'Brands Partnered' },
    { icon: '⭐', number: '98%', label: 'Satisfaction Rate' },
    { icon: '🚀', number: '50+', label: 'Websites Built' },
    { icon: '📊', number: '500M+', label: 'Ad Impressions' },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Our Experience & Journey
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            From startup to trusted digital partner. Here's how we've grown and what we've learned along the way.
          </p>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8'>
            {achievements.map((achievement, i) => (
              <div
                key={i}
                className='flex flex-col items-center text-center p-6 md:p-8 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'
              >
                <div className='text-4xl mb-3'>{achievement.icon}</div>
                <h3 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-1">
                  {achievement.number}
                </h3>
                <p className="font-['Inter-regular'] text-white/50 text-xs md:text-sm">
                  {achievement.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-4xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-16 md:mb-20">
            Our <span className='text-white/40'>Journey</span>
          </h2>

          <div className='space-y-0'>
            {timeline.map((item, i) => (
              <div key={i} className='relative pb-12 md:pb-16 flex gap-6 md:gap-10'>
                {/* Timeline marker */}
                <div className='relative flex flex-col items-center'>
                  <div className='w-4 h-4 md:w-5 md:h-5 bg-white rounded-full border-4 md:border-4 border-black ring-2 md:ring-2 ring-white/20' />
                  {i < timeline.length - 1 && (
                    <div className='w-px h-12 md:h-16 bg-white/10 mt-2' />
                  )}
                </div>

                {/* Content */}
                <div className='pt-1 flex-1'>
                  <h3 className="font-['c'] text-white text-2xl md:text-3xl tracking-tight mb-2">
                    {item.year}
                  </h3>
                  <h4 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-3">
                    {item.title}
                  </h4>
                  <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-5xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-16 md:mb-20">
            What We've<br/><span className='text-white/40'>Learned</span>
          </h2>

          <div className='space-y-6 md:space-y-8'>
            <div className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'>
              <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-3">
                ✓ Every Brand is Unique
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Generic solutions don't work. Every brand needs a custom strategy tailored to their goals, market, and competition.
              </p>
            </div>

            <div className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'>
              <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-3">
                ✓ Execution Matters More Than Ideas
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Good ideas are common. Exceptional execution is rare. That's where the real value lies, and that's our strength.
              </p>
            </div>

            <div className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'>
              <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-3">
                ✓ Data Drives Decisions
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Gut feelings are unreliable. Analytics, testing, and real user behavior guide every decision we make.
              </p>
            </div>

            <div className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'>
              <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-3">
                ✓ Communication is Everything
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Clear, honest communication builds trust. We listen, advise, and keep clients informed every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='relative w-full bg-black py-16 md:py-24 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-3xl mx-auto text-center'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Let Us Help You Grow
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            With over 5 years of experience and 150+ projects under our belt, we know how to deliver results.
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

export default ExperiencePage
