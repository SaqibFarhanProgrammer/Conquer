import React from 'react'

export const metadata = {
  title: 'Our Policy - Conquer',
  description: 'Read our transparent business policies covering project agreements, payments, revisions, delivery, and more.',
}

function PolicyPage() {
  const policies = [
    {
      number: '01',
      icon: '📋',
      title: 'Project Agreement',
      description: 'Every project begins with a written agreement — either a formal contract, a proposal document, or a confirmed WhatsApp/email exchange outlining the scope, price, and timeline. Work does not begin until both parties have agreed on the project details and the initial payment has been received.',
    },
    {
      number: '02',
      icon: '💳',
      title: 'Payment Policy',
      description: 'We follow a structured payment schedule: 50% before work begins, 25% after first draft/design approval, 25% before final handover. Payments accepted via Bank Transfer, Easypaisa, JazzCash, or USDT. Monthly retainer services due on the 1st of each month.',
    },
    {
      number: '03',
      icon: '🔄',
      title: 'Revision Policy',
      description: 'Design & Graphics: Up to 3 free revisions per deliverable. Web Development: Up to 2 free revision rounds after delivery. Video Editing: Up to 2 free revisions. A "revision" means adjustments within the original agreed scope.',
    },
    {
      number: '04',
      icon: '⏱️',
      title: 'Delivery & Timelines',
      description: 'We take deadlines seriously. Timelines begin from when the kickoff payment is received and all required materials are submitted. Client delays in providing feedback will result in automatic deadline extension by the same number of days.',
    },
    {
      number: '05',
      icon: '🤝',
      title: 'Client Responsibilities',
      description: 'Provide all required content within 3 business days of project kickoff. Give clear, consolidated feedback. Designate a single point of contact for approvals. Respond to review requests within 48–72 hours. Ensure all content is legally owned or licensed.',
    },
    {
      number: '06',
      icon: '©️',
      title: 'Ownership & IP Rights',
      description: 'Upon receipt of full and final payment, all ownership rights transfer to the client. Until full payment is received, all work remains the intellectual property of Conquer. We reserve the right to display completed work in our portfolio unless an NDA is signed.',
    },
    {
      number: '07',
      icon: '💰',
      title: 'Refund Policy',
      description: 'Before work begins: Full refund if cancellation is requested within 24 hours. After work has started: No refund on the kickoff payment. Ad campaign spend is non-refundable as it goes directly to platforms.',
    },
    {
      number: '08',
      icon: '🔒',
      title: 'Confidentiality & Privacy',
      description: 'We will never share, sell, or disclose your business information to any third party. We\'re happy to sign an NDA upon request. All client data is stored securely and deleted upon project completion if requested.',
    },
  ]

  return (
    <div className='bg-black'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[70vh] flex items-center px-6 md:px-10 pt-32 pb-16'>
        <div className='max-w-5xl mx-auto'>
          <h1 className="font-['Inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
            Our Policy
          </h1>
          <p className="font-['Inter-regular'] text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            Clear terms, honest work, zero confusion. Here's everything you need to know about how we operate.
          </p>
          <p className="font-['Inter-regular'] text-white/50 text-base md:text-lg leading-relaxed max-w-3xl mt-6">
            At Conquer, we believe great partnerships are built on transparency and trust. Please read carefully before starting your project.
          </p>
        </div>
      </section>

      {/* Policies Grid */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10'>
            {policies.map((policy, i) => (
              <div
                key={i}
                className='p-8 md:p-10 rounded-2xl border border-white/[0.06] hover:border-white/20 transition-all duration-300 hover:bg-white/[0.02]'
              >
                <div className='flex items-start gap-4 mb-4'>
                  <div className='text-4xl'>{policy.icon}</div>
                  <span className="font-['c'] text-white/30 text-3xl tracking-tight">
                    {policy.number}
                  </span>
                </div>
                <h3 className="font-['Inter'] text-white text-xl md:text-2xl tracking-tight mb-3">
                  {policy.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base leading-relaxed">
                  {policy.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Policies */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-5xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-14 md:mb-20">
            More <span className='text-white/40'>Policies</span>
          </h2>

          <div className='space-y-8 md:space-y-12'>
            {/* Ad Campaign Policy */}
            <div>
              <h3 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-4">
                📢 Ad Campaign Policy (Meta & Google)
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Our ad management service covers strategy, creative, setup, and optimization. Ad budget is separate from our management fee and is paid directly by the client to Meta/Google. We provide monthly performance reports covering reach, impressions, clicks, leads, and spend. We do not guarantee specific results, but we guarantee our best effort, continuous optimization, and transparent reporting. Minimum recommended monthly budget: PKR 30,000 or USD 100.
              </p>
            </div>

            {/* Communication Policy */}
            <div>
              <h3 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-4">
                💬 Communication Policy
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Primary communication channel: WhatsApp or Email. Our working hours are Monday to Saturday, 10 AM – 7 PM (PKT). We aim to respond to all messages within 4–6 business hours. For urgent matters, please mark your message as "URGENT" and we will prioritize it. Please avoid sending project feedback via multiple channels simultaneously.
              </p>
            </div>

            {/* Service Termination */}
            <div>
              <h3 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-4">
                🚫 Service Termination
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Either party may terminate a project with written notice. Client-initiated termination: Payment is owed for all work completed up to the termination date. Advance payments are non-refundable. For monthly retainer services, a 15-day written notice is required. We reserve the right to refuse any project that requires us to produce illegal, unethical, or harmful content.
              </p>
            </div>

            {/* Governing Law */}
            <div>
              <h3 className="font-['Inter'] text-white text-2xl md:text-3xl tracking-tight mb-4">
                ⚖️ Governing Law & Jurisdiction
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                These policies are governed by the laws of the Islamic Republic of Pakistan. Any disputes will first be resolved through mutual negotiation in good faith. If a resolution cannot be reached, both parties agree to seek mediation before pursuing any legal action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Commitments */}
      <section className='relative w-full bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-5xl mx-auto'>
          <h2 className="font-['Inter-regular'] text-white text-4xl md:text-5xl tracking-tight mb-14 md:mb-20">
            Our <span className='text-white/40'>Commitments</span>
          </h2>

          <div className='space-y-4 md:space-y-6'>
            <div className='flex gap-4 md:gap-6 p-6 md:p-8 rounded-xl border border-white/[0.06]'>
              <div className='text-2xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-1">
                  Transparent Communication
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base">
                  No hidden fees, no surprises. We're upfront about costs, timelines, and what's possible.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6 p-6 md:p-8 rounded-xl border border-white/[0.06]'>
              <div className='text-2xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-1">
                  Quality Delivery
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base">
                  Every project is treated with the same level of care and attention to detail.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6 p-6 md:p-8 rounded-xl border border-white/[0.06]'>
              <div className='text-2xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-1">
                  On-Time Delivery
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base">
                  We commit to timelines and keep you informed every step of the way.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6 p-6 md:p-8 rounded-xl border border-white/[0.06]'>
              <div className='text-2xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-1">
                  Fair Pricing
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base">
                  Competitive rates without compromising on quality. You get what you pay for.
                </p>
              </div>
            </div>

            <div className='flex gap-4 md:gap-6 p-6 md:p-8 rounded-xl border border-white/[0.06]'>
              <div className='text-2xl flex-shrink-0'>✓</div>
              <div>
                <h3 className="font-['Inter'] text-white text-lg tracking-tight mb-1">
                  No Project Abandonment
                </h3>
                <p className="font-['Inter-regular'] text-white/60 text-sm md:text-base">
                  We've never abandoned a project. If issues arise, we work toward a fair resolution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Questions CTA */}
      <section className='relative w-full bg-black py-16 md:py-24 px-6 md:px-10 border-t border-white/[0.06]'>
        <div className='max-w-3xl mx-auto text-center'>
          <h2 className="font-['Inter-regular'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Questions About Our Policies?
          </h2>
          <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-8">
            We're an open book. Reach out and let's have an honest conversation before we start.
          </p>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Start Your Project
            </a>
            <a
              href="mailto:support@conquer-360.com"
              className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white font-['Inter'] text-sm tracking-wide rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PolicyPage
