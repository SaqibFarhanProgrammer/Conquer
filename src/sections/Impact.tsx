import React from 'react'

const works = [
  {
    category: 'Web Design & Development',
    title: 'E-Commerce Websites',
    desc: '50+ complete e-commerce websites delivered — from product stores to full-scale shopping platforms.',
    stats: [
      { value: '50+', label: 'Websites' },
      { value: '340%', label: 'Avg CVR' },
      { value: '100%', label: 'On Time' },
    ],
    tags: [],
    size: 'large',
  },
  {
    category: 'Product Photography',
    title: '100+ Brand Shoots',
    desc: 'Hair care, skincare, fashion & lifestyle — studio quality shots that sell.',
    stats: [],
    tags: ['Hair Care', 'Skincare', 'Fashion'],
    size: 'medium',
  },
  {
    category: 'Brand Building',
    title: 'Luxury Brand Identity',
    desc: 'Complete brand system — logo, guidelines, packaging & full positioning.',
    stats: [],
    tags: ['Logo', 'Guidelines', 'Packaging'],
    size: 'medium',
  },
  {
    category: 'Performance Marketing',
    title: '100+ Campaigns Run',
    desc: 'Meta Ads, Google Ads, retargeting & scaling — results that matter.',
    stats: [
      { value: '8×', label: 'ROAS' },
      { value: '-60%', label: 'CPC' },
      { value: '50K+', label: 'Leads' },
    ],
    tags: [],
    size: 'large',
  },
  {
    category: 'Video Production',
    title: 'Brand Video Series',
    desc: 'Reels, ads & brand films with 2M+ organic reach across platforms.',
    stats: [],
    tags: ['Adobe Premiere', 'Canva Pro'],
    size: 'full',
  },
]

function Work() {
  return (
    <section id="work" className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
            Our Work
          </span>
          <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Work That Speaks
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {works.map((work, index) => (
            <div
              key={index}
              className={`group relative p-8 md:p-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 overflow-hidden ${
                work.size === 'full' ? 'md:col-span-2' : ''
              } ${work.size === 'large' ? 'md:aspect-[4/3]' : 'md:aspect-[4/3]'}`}
            >
              {/* Subtle gradient on hover */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 h-full flex flex-col">
                
                {/* Category */}
                <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase mb-6">
                  {work.category}
                </span>

                {/* Title */}
                <h3 className="font-['a'] text-white text-2xl md:text-3xl lg:text-4xl tracking-tight mb-4">
                  {work.title}
                </h3>

                {/* Description */}
                <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed mb-8 max-w-md">
                  {work.desc}
                </p>

                {/* Stats Row */}
                {work.stats.length > 0 && (
                  <div className="mt-auto flex items-end gap-8 md:gap-12">
                    {work.stats.map((stat, i) => (
                      <div key={i}>
                        <span className="font-['c'] text-white text-3xl md:text-4xl lg:text-5xl tracking-tight block">
                          {stat.value}
                        </span>
                        <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase mt-1 block">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tags */}
                {work.tags.length > 0 && (
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    {work.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-full border border-white/10 font-['Inter-regular'] text-white/50 text-[11px] tracking-wide group-hover:border-white/20 group-hover:text-white/70 transition-all duration-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Work