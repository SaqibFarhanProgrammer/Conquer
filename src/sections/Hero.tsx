import React from 'react'

function Hero() {
  return (
    <div className='relative rounded-b-2xl w-full h-screen overflow-hidden bg-black'>
      
      {/* Background Image */}
      <img 
        src="https://ik.imagekit.io/mmyzvdovbv/conquer/Gemini_Generated_Image_fiws3jfiws3jfiws.png" 
        className='absolute top-0 left-0 w-full h-full object-cover saturate-0 opacity-60'  
        alt="Hero Background" 
      />

      {/* Dark Gradient Overlay */}
      <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/70 via-black/50 to-black/80' />

      {/* Centered Content */}
      <div className='relative z-10 flex flex-col items-center justify-center w-full h-full px-6 text-center pt-16'>
        

        {/* Main Heading */}
        <h1 className="font-['inter-regular'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight max-w-4xl">
          We Build Brands.
          That Conquer
        </h1>

        {/* Subtext */}
        <p className="font-['Inter-regular'] text-white/80 text-sm md:text-base leading-relaxed max-w-lg mt-5 md:mt-6">
          Web Design, Mobile Apps, Meta & Google Ads, Video Editing, Graphic Design — every digital service your brand needs.
        </p>

        {/* Buttons Row */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-8 md:mt-10">
          
          {/* Primary Button */}
          <a 
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start a Project
          </a>

          {/* Secondary Button */}
          <a 
            href="/work"
            className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white font-['Inter'] text-sm tracking-wide rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
          >
            Explore Work
          </a>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/20 relative overflow-hidden">
            <div className="w-full h-3 bg-white/60 absolute top-0 animate-bounce" />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Hero