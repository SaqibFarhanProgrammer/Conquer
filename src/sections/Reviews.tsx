import React from 'react'

const reviews = [
  {
    rating: 5,
    service: 'Web Design',
    text: "Honestly didn't expect this level of work. They rebuilt our whole website and within a month our sales were up. The team was easy to work with and always responded fast.",
    initials: 'AK',
    name: 'Ahmed Khan',
    role: 'Business Owner',
  },
  {
    rating: 5,
    service: 'Meta Ads',
    text: "I was spending a lot on ads and getting nothing back. Conquer took over and completely turned it around. Now every rupee I spend actually makes sense. Really happy with the results.",
    initials: 'SR',
    name: 'Sara Rehman',
    role: 'E-Commerce Seller',
  },
  {
    rating: 5,
    service: 'Brand Building',
    text: "They built my brand from zero. Logo, colors, packaging, everything. People now stop and ask about my brand wherever I go. That's the best feeling and it's because of their work.",
    initials: 'OM',
    name: 'Omar Mirza',
    role: 'Brand Founder',
  },
  {
    rating: 5,
    service: 'Product Photography',
    text: "The photos came out better than I imagined. My products finally look premium and customers keep commenting on how good they look. Sales definitely improved after the shoot.",
    initials: 'FA',
    name: 'Fatima Aslam',
    role: 'Skincare Entrepreneur',
  },
  {
    rating: 5,
    service: 'Google Ads',
    text: "My cost per lead dropped by more than half. I was almost giving up on Google ads before I found these guys. Now it's one of my best performing channels. Proper professionals.",
    initials: 'BH',
    name: 'Bilal Hassan',
    role: 'Service Business Owner',
  },
  {
    rating: 5,
    service: 'Video Production',
    text: "Got a brand video made and it blew up on Instagram. Wasn't expecting that kind of reach honestly. The editing, the vibe, everything was exactly what I had in mind. Will do more.",
    initials: 'ZN',
    name: 'Zara Noor',
    role: 'Content Creator',
  },
]

const stats = [
  { value: '150+', label: 'Happy Clients' },
  { value: '4.9★', label: 'Avg Rating' },
  { value: '98%', label: 'Satisfaction' },
  { value: '80+', label: 'Reviews' },
]

function Reviews() {
  // Double for seamless infinite loop
  const allReviews = [...reviews, ...reviews]

  return (
    <section className="relative w-full bg-black py-24 md:py-32 lg:py-40 overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-16 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          
          <div>
            <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
              Client Reviews
            </span>
            <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              What Our Clients<br />Say
            </h2>
          </div>

          {/* Overall Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-white text-sm">★</span>
              ))}
            </div>
            <div>
              <span className="font-['c'] text-white text-2xl md:text-3xl block">4.9/5</span>
              <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-wide">Based on 80+ reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full mb-20 md:mb-28">
        
        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-16 md:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-16 md:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <div 
          className="flex gap-5 w-max"
          style={{
            animation: 'scroll-reviews 40s linear infinite',
          }}
        >
          {allReviews.map((review, index) => (
            <div
              key={index}
              className="group relative w-[340px] md:w-[400px] flex-shrink-0 p-7 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500"
            >
              {/* Hover glow */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                
                {/* Stars + Service */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="text-white text-xs">★</span>
                    ))}
                  </div>
                  <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase">
                    {review.service}
                  </span>
                </div>

                {/* Quote */}
                <p className="font-['Inter-regular'] text-white/60 text-sm leading-relaxed mb-8">
                    {`"${review.text}"`}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="font-['Inter'] text-white text-xs font-bold">{review.initials}</span>
                  </div>
                  <div>
                    <span className="font-['Inter-regular'] text-white text-sm block">{review.name}</span>
                    <span className="font-['Inter-regular'] text-white/30 text-[11px]">{review.role}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-12 border-t border-white/[0.06]">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <span className="font-['c'] text-white text-3xl md:text-4xl lg:text-5xl tracking-tight block">
                {stat.value}
              </span>
              <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase mt-2 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Inline CSS Animation */}
      <style>{`
        @keyframes scroll-reviews {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

    </section>
  )
}

export default Reviews