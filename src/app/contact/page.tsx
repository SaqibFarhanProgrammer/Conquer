import React from 'react'

export const metadata = {
  title: 'Contact Us - Conquer',
  description: 'Get in touch with Conquer. We reply within 24 hours. Let\'s build something great together.',
}

function ContactPage() {
  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      value: 'support@conquer-360.com',
      link: 'mailto:support@conquer-360.com',
    },
    {
      icon: '📱',
      title: 'WhatsApp / Call',
      value: '+92 300 1234567',
      link: 'https://wa.me/923001234567',
    },
    {
      icon: '🕐',
      title: 'Business Hours',
      value: 'Mon – Sat · 10am – 7pm PKT',
      link: '#',
    },
    {
      icon: '⚡',
      title: 'Response Time',
      value: 'We reply within 24 hours',
      link: '#',
    },
  ]

  const services = [
    'Web Design and Development',
    'Meta Ads Management',
    'Google Ads Management',
    'Video Editing',
    'Graphics Design',
    'Social Media Management',
    'Brand Building',
    'Product Photography',
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Let's Build Something Great Together
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            Ready to grow your brand? Tell us about your project and we'll get back to you within 24 hours with a custom plan.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-y border-white/[0.06]'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
            {contactMethods.map((method, i) => (
              <a
                key={i}
                href={method.link}
                className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-all duration-300 hover:bg-white/[0.02]'
              >
                <div className='text-4xl mb-4'>{method.icon}</div>
                <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-2">
                  {method.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base break-all">
                  {method.value}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16'>
            {/* Left Side - Info */}
            <div>
              <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-10">
                How We Work
              </h2>

              <div className='space-y-6 md:space-y-8 mb-12'>
                <div>
                  <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-3">
                    01. Discovery Call
                  </h3>
                  <p className="font-['Inter-regular'] text-white/60 text-base leading-relaxed">
                    We listen to your goals, challenges, and vision. No pitch, just genuine conversation.
                  </p>
                </div>

                <div>
                  <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-3">
                    02. Custom Proposal
                  </h3>
                  <p className="font-['Inter-regular'] text-white/60 text-base leading-relaxed">
                    Based on our conversation, we create a tailored proposal with scope, timeline, and cost.
                  </p>
                </div>

                <div>
                  <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-3">
                    03. Kickoff & Delivery
                  </h3>
                  <p className="font-['Inter-regular'] text-white/60 text-base leading-relaxed">
                    Once you're on board, we get to work. Regular updates, transparent communication throughout.
                  </p>
                </div>

                <div>
                  <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-3">
                    04. Launch & Support
                  </h3>
                  <p className="font-['Inter-regular'] text-white/60 text-base leading-relaxed">
                    Project delivered. We continue supporting you to ensure everything runs smoothly.
                  </p>
                </div>
              </div>

              <div className='p-6 md:p-8 rounded-2xl border border-white/[0.06]'>
                <p className="font-['Inter-regular'] text-white/70 text-sm md:text-base leading-relaxed">
                  <span className='text-white font-["Inter"]'>💡 Pro Tip:</span> The more details you provide upfront, the better our proposal will be. Tell us about your budget, timeline, and specific requirements.
                </p>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className='p-8 md:p-12 rounded-2xl border border-white/[0.06]'>
              <h2 className="font-['Inter'] text-white text-2xl tracking-tight mb-8">
                Request a Free Quote
              </h2>

              <form className='space-y-6'>
                {/* First Name */}
                <div>
                  <label htmlFor='firstName' className="font-['Inter-regular'] text-white/60 text-sm block mb-2">
                    First Name
                  </label>
                  <input
                    type='text'
                    id='firstName'
                    name='firstName'
                    placeholder='Your first name'
                    className='w-full px-4 py-3 bg-white/5 border border-white/[0.06] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors font-["Inter-regular"] text-sm'
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label htmlFor='lastName' className="font-['Inter-regular'] text-white/60 text-sm block mb-2">
                    Last Name
                  </label>
                  <input
                    type='text'
                    id='lastName'
                    name='lastName'
                    placeholder='Your last name'
                    className='w-full px-4 py-3 bg-white/5 border border-white/[0.06] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors font-["Inter-regular"] text-sm'
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor='phone' className="font-['Inter-regular'] text-white/60 text-sm block mb-2">
                    Phone Number
                  </label>
                  <input
                    type='tel'
                    id='phone'
                    name='phone'
                    placeholder='+92 3XX XXX XXXX'
                    className='w-full px-4 py-3 bg-white/5 border border-white/[0.06] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors font-["Inter-regular"] text-sm'
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor='email' className="font-['Inter-regular'] text-white/60 text-sm block mb-2">
                    Email Address
                  </label>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    placeholder='your@email.com'
                    className='w-full px-4 py-3 bg-white/5 border border-white/[0.06] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors font-["Inter-regular"] text-sm'
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor='service' className="font-['Inter-regular'] text-white/60 text-sm block mb-2">
                    Service Needed
                  </label>
                  <select
                    id='service'
                    name='service'
                    className='w-full px-4 py-3 bg-white/5 border border-white/[0.06] rounded-lg text-white focus:outline-none focus:border-white/20 transition-colors font-["Inter-regular"] text-sm'
                  >
                    <option value='' className='bg-black'>Select a service...</option>
                    {services.map((service, i) => (
                      <option key={i} value={service} className='bg-black'>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor='message' className="font-['Inter-regular'] text-white/60 text-sm block mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id='message'
                    name='message'
                    placeholder='Share your ideas, goals, and any details that help us understand your project...'
                    rows={4}
                    className='w-full px-4 py-3 bg-white/5 border border-white/[0.06] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors font-["Inter-regular"] text-sm resize-none'
                  />
                </div>

                {/* Privacy Notice */}
                <div className='p-3 md:p-4 bg-white/5 border border-white/[0.06] rounded-lg'>
                  <p className="font-['Inter-regular'] text-white/50 text-xs md:text-sm">
                    🔒 Your information is kept 100% private and never shared.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type='submit'
                  className='w-full px-8 py-3 bg-white text-black font-["Inter"] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95'
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Socials Section */}
      <section className='relative w-full bg-black py-16 md:py-20 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-4xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-2xl md:text-3xl tracking-tight mb-8 text-center">
            Follow Us
          </h2>
          <div className='flex items-center justify-center gap-6 md:gap-8'>
            <a href='https://www.instagram.com/conquer010/' target='_blank' rel='noopener noreferrer' className='w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full border border-white/[0.06] hover:border-white/20 transition-colors duration-300 text-xl'>
              📷
            </a>
            <a href='https://www.facebook.com/profile.php?id=61576568527949' target='_blank' rel='noopener noreferrer' className='w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full border border-white/[0.06] hover:border-white/20 transition-colors duration-300 text-xl'>
              👍
            </a>
            <a href='https://www.linkedin.com/company/conquer-1/' target='_blank' rel='noopener noreferrer' className='w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full border border-white/[0.06] hover:border-white/20 transition-colors duration-300 text-xl'>
              💼
            </a>
            <a href='https://pin.it/1Fw6VYGBr' target='_blank' rel='noopener noreferrer' className='w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full border border-white/[0.06] hover:border-white/20 transition-colors duration-300 text-xl'>
              📌
            </a>
          </div>
        </div>
      </section>

      {/* Status Banner */}
      <section className='relative w-full bg-black py-8 md:py-12 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/[0.06]'>
            <span className='w-2 h-2 md:w-2.5 md:h-2.5 bg-green-500 rounded-full'></span>
            <span className="font-['Inter-regular'] text-white/70 text-xs md:text-sm">
              Currently Taking New Clients
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
