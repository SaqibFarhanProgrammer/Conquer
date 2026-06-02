import React from 'react'

export const metadata = {
  title: 'Skills - Conquer',
  description: 'Discover the diverse skills and expertise across our team of creative professionals.',
}

function SkillsPage() {
  const skillCategories = [
    {
      category: 'Design & Branding',
      skills: [
        { name: 'UI/UX Design', level: 95 },
        { name: 'Brand Strategy', level: 90 },
        { name: 'Logo Design', level: 95 },
        { name: 'Visual Identity', level: 92 },
        { name: 'Print Design', level: 88 },
        { name: 'Motion Graphics', level: 85 },
      ],
    },
    {
      category: 'Web & Development',
      skills: [
        { name: 'Web Design', level: 98 },
        { name: 'Frontend Development', level: 95 },
        { name: 'Responsive Design', level: 98 },
        { name: 'E-commerce Platforms', level: 92 },
        { name: 'CMS Development', level: 90 },
        { name: 'Performance Optimization', level: 88 },
      ],
    },
    {
      category: 'Digital Marketing',
      skills: [
        { name: 'Meta Ads Management', level: 96 },
        { name: 'Google Ads Management', level: 94 },
        { name: 'Campaign Strategy', level: 93 },
        { name: 'Audience Targeting', level: 95 },
        { name: 'A/B Testing', level: 91 },
        { name: 'Analytics & Reporting', level: 89 },
      ],
    },
    {
      category: 'Content & Media',
      skills: [
        { name: 'Video Editing', level: 94 },
        { name: 'Social Media Content', level: 96 },
        { name: 'Photography', level: 92 },
        { name: 'Copywriting', level: 88 },
        { name: 'Animation', level: 85 },
        { name: 'Audio Production', level: 83 },
      ],
    },
  ]

  const tools = [
    { category: 'Design Tools', items: ['Figma', 'Adobe Creative Suite', 'Canva Pro', 'Sketch'] },
    { category: 'Development', items: ['Next.js', 'React', 'Tailwind CSS', 'HTML/CSS/JS', 'WordPress', 'Shopify'] },
    { category: 'Marketing', items: ['Meta Business Suite', 'Google Ads Manager', 'HubSpot', 'Analytics'] },
    { category: 'Video & Media', items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Lightroom'] },
  ]

  const expertise = [
    { icon: '📱', title: 'Mobile First Design', description: 'Every project is designed with mobile users in mind first.' },
    { icon: '⚡', title: 'High Performance', description: 'Fast loading times and optimized user experiences across all devices.' },
    { icon: '🎯', title: 'Data-Driven', description: 'Decisions backed by analytics, testing, and real user behavior.' },
    { icon: '🔄', title: 'Agile Approach', description: 'Flexible, iterative process that adapts to feedback and market changes.' },
    { icon: '🌍', title: 'Global Perspective', description: 'Experience working with brands across different regions and markets.' },
    { icon: '🚀', title: 'Growth Focused', description: 'Every strategy and design decision is aligned with business growth goals.' },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Our Skills & Expertise
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            A comprehensive toolkit of skills, expertise, and capabilities that power every project we deliver.
          </p>
        </div>
      </section>

      {/* Skills Grid */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16'>
            {skillCategories.map((category, i) => (
              <div key={i}>
                <h2 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-10">
                  {category.category}
                </h2>
                <div className='space-y-6'>
                  {category.skills.map((skill, j) => (
                    <div key={j} className='flex flex-col gap-2'>
                      <div className='flex items-center justify-between'>
                        <span className="font-['Inter-regular'] text-white text-sm md:text-base">
                          {skill.name}
                        </span>
                        <span className="font-['Inter-regular'] text-white/50 text-xs md:text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className='w-full h-2 bg-white/10 rounded-full overflow-hidden'>
                        <div
                          className='h-full bg-gradient-to-r from-white/60 to-white rounded-full transition-all duration-500'
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Tech */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-b border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-16 md:mb-20">
            Tools & <span className='text-white/40'>Technologies</span>
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10'>
            {tools.map((toolGroup, i) => (
              <div key={i} className='p-8 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-colors duration-300'>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-6">
                  {toolGroup.category}
                </h3>
                <ul className='space-y-3'>
                  {toolGroup.items.map((item, j) => (
                    <li key={j}>
                      <span className="font-['Inter-regular'] text-white/60 text-sm md:text-base hover:text-white transition-colors duration-300 cursor-default">
                        ✓ {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Highlights */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-7xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-16 md:mb-20">
            What Makes<br/><span className='text-white/40'>Us Different</span>
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10'>
            {expertise.map((item, i) => (
              <div
                key={i}
                className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-all duration-300 hover:bg-white/[0.02]'
              >
                <div className='text-4xl mb-4'>{item.icon}</div>
                <h3 className="font-['Inter'] text-white text-lg md:text-xl tracking-tight mb-3">
                  {item.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  {item.description}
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
            Ready to Put These Skills to Work?
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            Let's discuss your project and how our expertise can drive results for your business.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  )
}

export default SkillsPage
