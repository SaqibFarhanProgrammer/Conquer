import React from 'react'

export const metadata = {
  title: 'Testimonials - Conquer',
  description: 'See what our clients have to say about working with Conquer.',
}

function TestimonialsPage() {
  const testimonials = [
    {
      quote: 'Conquer took our brand from invisible to unforgettable. Their strategy was spot-on and the execution was flawless.',
      author: 'Sarah M.',
      role: 'E-commerce Owner',
      company: 'Fashion Brand',
      rating: 5,
    },
    {
      quote: 'The ROI on our ads was incredible. They optimized our campaigns and increased conversions by 250% in just 3 months.',
      author: 'Hassan K.',
      role: 'Marketing Manager',
      company: 'Tech Startup',
      rating: 5,
    },
    {
      quote: 'Best decision we made was hiring Conquer. They delivered on time, under budget, and with exceptional quality.',
      author: 'Amira J.',
      role: 'Business Owner',
      company: 'E-commerce Store',
      rating: 5,
    },
    {
      quote: 'Our website redesign was a game-changer. User engagement went up, bounce rate went down, and sales followed.',
      author: 'Ahmed Z.',
      role: 'CEO',
      company: 'Retail Company',
      rating: 5,
    },
    {
      quote: 'Professional, reliable, and they actually care about results. Not just a vendor, but a true partner.',
      author: 'Fatima L.',
      role: 'Brand Manager',
      company: 'Digital Product',
      rating: 5,
    },
    {
      quote: 'The video content they created for us went viral. 500K+ views in the first week. Amazing work.',
      author: 'Tariq M.',
      role: 'Content Creator',
      company: 'Media Company',
      rating: 5,
    },
  ]

  const stats = [
    { icon: '⭐', number: '98%', label: 'Client Satisfaction' },
    { icon: '🔄', number: '85%', label: 'Return Clients' },
    { icon: '📈', number: '250%', label: 'Avg. ROI Increase' },
    { icon: '⏱️', number: '100%', label: 'On-Time Delivery' },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            What Our Clients Say
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            Real feedback from real clients who've seen real results working with Conquer.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className='relative w-full bg-black py-12 md:py-16 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8'>
            {stats.map((stat, i) => (
              <div key={i} className='flex flex-col items-center text-center'>
                <div className='text-4xl mb-3'>{stat.icon}</div>
                <h3 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-1">
                  {stat.number}
                </h3>
                <p className="font-['Inter-regular'] text-white/50 text-xs md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10'>
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-all duration-300 hover:bg-white/[0.02] flex flex-col'
              >
                {/* Stars */}
                <div className='flex gap-1 mb-4'>
                  {Array(testimonial.rating)
                    .fill(0)
                    .map((_, j) => (
                      <span key={j} className='text-lg'>⭐</span>
                    ))}
                </div>

                {/* Quote */}
                <p className="font-['Inter-regular'] text-white/70 text-base leading-relaxed mb-6 flex-grow">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className='border-t border-white/[0.06] pt-6'>
                  <h4 className="font-['Inter'] text-white text-base tracking-tight mb-1">
                    {testimonial.author}
                  </h4>
                  <p className="font-['Inter-regular'] text-white/50 text-sm">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-5xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-10 md:mb-14">
            Why Clients<br/><span className='text-white/40'>Trust Us</span>
          </h2>

          <div className='space-y-6 md:space-y-8 max-w-3xl'>
            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Proven Track Record
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  Over 150 successful projects across web design, marketing, and digital services.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Transparency & Honesty
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  We're upfront about what's possible, what it costs, and how long it takes.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Dedicated Support
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  Direct access to our team. No gatekeepers, no frustrating waiting times.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  Results-Focused
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  Every decision, every design, every strategy is tied to your business goals.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6'>
              <div className='text-3xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-2">
                  On-Time Delivery
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  We commit to timelines and deliver. No excuses, no delays, just results.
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
            Join Hundreds of Satisfied Clients
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            Let's work together to achieve your business goals. Get started with a free consultation.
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

export default TestimonialsPage
