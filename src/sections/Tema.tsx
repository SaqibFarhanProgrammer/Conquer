import React from 'react'

const teamMembers = [
  {
    name: 'Maaz Khan',
    role: 'Founder & CEO',
    image: 'https://media.licdn.com/dms/image/v2/D4E03AQG0bdUExZ5rEg/profile-displayphoto-crop_800_800/B4EZpDrJTxKYAI-/0/1762071976585?e=1779321600&v=beta&t=OAyyK3o9hl6QN8nlSpKFo9W2Q9HLyE31m0T5E9sECIE',
  },
  {
    name: 'Muhammad Shakeeb',
    role: 'Director Operations',
    image: 'https://instagram.fkhi28-1.fna.fbcdn.net/v/t51.2885-19/490645976_1039160358089926_8915777814619499166_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fkhi28-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2gEm0VfG2pvmC0VC2L6o2DXNSAFVyiFKa6-nSK2Ps60X0gEBiA2VoFzMAEfErgkLs4I&_nc_ohc=_woZDXLbjwAQ7kNvwFxfU3h&_nc_gid=MnUxKgQN9m-yuJJ9gjeomQ&edm=APoiHPcBAAAA&ccb=7-5&oh=00_Af604rgry6Kkmv92WngxQxlsC4G7lA_qnx8JuIFM_IMpug&oe=69FCF286&_nc_sid=22de04',
  },
  {
    name: 'Mehrooz Khan',
    role: 'Director Business Dev',
    image: null,
  },
  {
    name: 'Zain Raza',
    role: 'Head of Performance',
    image: null,
  },
  {
    name: 'Fatima Noor',
    role: 'Meta Ads Specialist',
    image: null,
  },
  {
    name: 'Bilal Hassan',
    role: 'Google Ads Manager',
    image: null,
  },
  {
    name: 'Hania Malik',
    role: 'Creative Director',
    image: null,
  },
  {
    name: 'Rida Aslam',
    role: 'Brand Designer',
    image: null,
  },
  {
    name: 'Kamran Shah',
    role: 'UI/UX Designer',
    image: null,
  },
  {
    name: 'Asad Javed',
    role: 'Lead Developer',
    image: null,
  },
  {
    name: 'Maham Usman',
    role: 'Frontend Developer',
    image: null,
  },
  {
    name: 'Talha Khan',
    role: 'WordPress Developer',
    image: null,
  },
  {
    name: 'Zara Noor',
    role: 'Head of Video',
    image: null,
  },
  {
    name: 'Ibrahim Rauf',
    role: 'Video Editor',
    image: null,
  },
  {
    name: 'Nida Ali',
    role: 'Content Strategist',
    image: null,
  },
]

function TeamCard({ member }: { member: typeof teamMembers[0]    }) {
  const initials = member.name.split(' ').map(n => n[0]).join('').slice(0, 2)

  return (
    <div className="group flex-shrink-0 w   -[260px] md:w-[300px]">
      {/* Image Container */}
      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-5 bg-white/[0.03] border border-white/[0.06]">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="absolute top-0 left-0 w-full h-full object-cover saturate-0 group-hover:saturate-100 transition-all duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-white/[0.05] to-white/[0.02]">
            <span className="font-['c'] text-white/20 text-5xl md:text-6xl tracking-tight select-none">
              {initials}
            </span>
          </div>
        )}
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Info */}
      <h4 className="font-['Inter-regular'] text-white text-sm md:text-base tracking-wide">
        {member.name}
      </h4>
      <p className="font-['Inter-regular'] text-white/30 text-[11px] md:text-xs tracking-[0.1em] uppercase mt-1">
        {member.role}
      </p>
    </div>
  )
}

function Team() {
  const allMembers = [...teamMembers, ...teamMembers]

  return (
    <section id="team" className="relative w-full bg-black py-24 md:py-32 lg:py-40 overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-16 md:mb-20">
        <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
          The People
        </span>
        <h2 className="font-['c'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
          Our Team
        </h2>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full">
        
        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-16 md:w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-16 md:w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <div
          className="flex gap-5 md:gap-6 w-max px-6 md:px-10"
          style={{
            animation: 'scroll-team 50s linear infinite',
          }}
        >
          {allMembers.map((member, index) => (
            <TeamCard key={index} member={member} />
          ))}
        </div>
      </div>

      {/* Inline CSS Animation */}
      <style>{`
        @keyframes scroll-team {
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

export default Team