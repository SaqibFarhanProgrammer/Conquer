import React from 'react'

const steps = [
  {
    num: '01',
    emoji: '🎯',
    title: 'Discovery Call',
    desc: 'We start by understanding your business, goals, target audience, and vision — completely free. No pressure, just clarity.',
    tags: ['Free Consultation', 'Goal Setting'],
  },
  {
    num: '02',
    emoji: '🗺️',
    title: 'Strategy & Planning',
    desc: 'Custom roadmap built around your business objectives and budget. We plan every detail before execution begins.',
    tags: ['Custom Roadmap', 'Timeline'],
  },
  {
    num: '03',
    emoji: '⚡',
    title: 'Design & Execute',
    desc: 'Our team builds, designs, and launches with precision and speed. You get regular updates throughout the process.',
    tags: ['Fast Delivery', 'Quality Check'],
  },
  {
    num: '04',
    emoji: '🚀',
    title: 'Launch & Scale',
    desc: 'We launch your project and continuously optimize, report, and grow as your long-term digital partner.',
    tags: ['Ongoing Support', 'Growth'],
  },
]

function Process() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-16 mb-16 md:mb-24">
          
          {/* Big Heading */}
          <div>
            <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
              * Process
            </span>
            <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Simple Process,<br />
              Exceptional Results
            </h2>
          </div>

          {/* Description */}
          <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed max-w-sm">
            See how our proven process transforms your brand with custom design solutions that deliver measurable impact from day one.
          </p>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {steps.map((step, index) => (
            <div 
              key={step.num}
              className="group relative p-8 md:p-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500"
            >
              {/* Top Row: Number + Emoji */}
              <div className="flex items-center justify-between mb-8">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white text-black font-['Inter'] text-xs font-bold">
                  {step.num}
                </span>
                <span className="text-2xl md:text-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                  {step.emoji}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-['c'] text-white text-xl md:text-2xl tracking-tight mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed mb-8">
                {step.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2">
                {step.tags.map((tag, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1.5 rounded-full border border-white/10 font-['Inter-regular'] text-white/50 text-[10px] tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover Glow */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 md:mt-28 text-center">
          <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-4">
            Currently accepting new projects
          </span>
          <h3 className="font-['a'] text-white text-2xl md:text-3xl lg:text-4xl tracking-tight mb-8">
            Ready to start your journey?
          </h3>
          <a 
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start a Project
          </a>
        </div>

      </div>
    </section>
  )
}

export default Process