/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";

const Insights = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const refs = useRef([]);

  const insights = [
    {
      category: "Architecture",
      title: "Building Scalable Systems for the Future",
      desc: "Exploring patterns and principles that enable applications to grow seamlessly from prototype to global scale.",
      icon: "ri-cloud-line",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      category: "Design",
      title: "The Art of Invisible Interfaces",
      desc: "How the best user experiences disappear into the background, letting users focus on what truly matters.",
      icon: "ri-palette-line",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      category: "Performance",
      title: "Optimizing for Perception, Not Just Metrics",
      desc: "Why perceived performance matters more than raw numbers, and how to design experiences that feel instant.",
      icon: "ri-speed-line",
      gradient: "from-orange-400 to-red-500"
    },
    {
      category: "Innovation",
      title: "Embracing Constraints as Creative Fuel",
      desc: "How limitations drive innovation and lead to more elegant, focused solutions.",
      icon: "ri-lightbulb-line",
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      category: "Leadership",
      title: "Systems Thinking in Product Development",
      desc: "Moving beyond features to understand the interconnected nature of products, teams, and user needs.",
      icon: "ri-team-line",
      gradient: "from-emerald-400 to-teal-500"
    },
    {
      category: "Technology",
      title: "The Future of Human-AI Collaboration",
      desc: "Exploring how artificial intelligence augments human creativity rather than replacing it.",
      icon: "ri-robot-2-line",
      gradient: "from-indigo-400 to-purple-500"
    },
  ];

  // Pre-defined star positions for pure rendering
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: (i % 3) + 1,
    top: (i * 7 + 13) % 100,
    left: (i * 11 + 7) % 100,
    opacity: ((i * 3 + 5) % 50 + 10) / 100,
    duration: ((i * 2 + 3) % 4) + 2,
    delay: (i * 7 + 1) % 5,
  }));

  // Pre-defined particle positions for cards
  const cardParticles = insights.map((_, cardIndex) => 
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      size: (i % 3) + 2,
      top: (i * 13 + cardIndex * 7 + 3) % 90 + 5,
      left: (i * 17 + cardIndex * 11 + 5) % 90 + 5,
      duration: ((i * 3 + cardIndex * 2 + 1) % 5) + 4,
      delay: ((i * 5 + cardIndex * 3 + 2) % 5),
    }))
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleCards((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.1 }
    );

    refs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const getFloatingDelay = (index) => {
    const delays = [0, 0.5, 1, 0.3, 0.8, 0.2];
    return delays[index % delays.length];
  };

  const getFloatingDuration = (index) => {
    const durations = [6, 7, 5, 8, 6, 7];
    return durations[index % durations.length];
  };

  return (
    <section
      id="insights"
      className="relative bg-gradient-to-b from-[#0A0A0F] via-[#0F0F12] to-[#0A0A0F] py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-400/5 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/3 rounded-full blur-[200px]"></div>
      </div>

      {/* Animated Stars - Using pre-defined values */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              width: star.size + 'px',
              height: star.size + 'px',
              top: star.top + '%',
              left: star.left + '%',
              opacity: star.opacity,
              animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Mind-blowing Header */}
        <div className="mb-20 text-center">
          <div className="relative inline-block">
            <div className="absolute -inset-20 bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
            
            <span className="relative inline-block text-xs text-cyan-400 font-mono tracking-[0.3em] uppercase mb-4 border border-cyan-400/20 px-6 py-2 rounded-full backdrop-blur-sm bg-cyan-400/5">
              <span className="absolute -inset-px bg-gradient-to-r from-cyan-400/20 via-transparent to-cyan-400/20 blur-sm"></span>
              ✦ What We Think ✦
            </span>
            
            <h2 className="relative text-6xl md:text-7xl font-bold text-white mb-4">
              Insights & 
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent ml-4 animate-pulse">
                Thinking
              </span>
            </h2>
            
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Exploring ideas that shape the future of technology and design
            </p>
          </div>
        </div>

        {/* Floating Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((item, index) => (
            <article
              key={index}
              ref={(el) => (refs.current[index] = el)}
              data-index={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative transition-all duration-1000 ease-out ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-24"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div 
                className="relative"
                style={{
                  animation: visibleCards.includes(index) 
                    ? `float ${getFloatingDuration(index)}s ease-in-out ${getFloatingDelay(index)}s infinite`
                    : 'none',
                }}
              >
                <div className="relative perspective-1000">
                  <div className={`
                    relative p-8 rounded-2xl backdrop-blur-xl border transition-all duration-700
                    bg-gradient-to-br from-white/[0.03] to-white/[0.01]
                    border-white/10 hover:border-transparent
                    hover:-translate-y-4 hover:scale-[1.02]
                    hover:shadow-2xl
                    overflow-hidden
                    transform-gpu
                    ${hoveredIndex === index ? 'rotate-y-3' : ''}
                  `}>
                    
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-700`}></div>
                    <div className={`absolute -inset-2 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-30 rounded-2xl blur-2xl transition-all duration-700 group-hover:scale-105`}></div>

                    {/* Floating Particles inside card - Pre-defined */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      {cardParticles[index] && cardParticles[index].map((particle) => (
                        <div
                          key={particle.id}
                          className="absolute rounded-full bg-white/5"
                          style={{
                            width: particle.size + 'px',
                            height: particle.size + 'px',
                            top: particle.top + '%',
                            left: particle.left + '%',
                            animation: `drift ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Icon */}
                    <div className="relative mb-6">
                      <div className="relative w-14 h-14">
                        <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl blur-2xl opacity-0 group-hover:opacity-40 transition-all duration-700 group-hover:scale-150`}></div>
                        <div className={`absolute inset-0 border-2 border-cyan-400/20 rounded-2xl animate-spin-slow group-hover:animate-none`}></div>
                        
                        <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl text-white shadow-xl transition-all duration-700 
                          group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-2xl
                          overflow-hidden
                        `}>
                          <i className={`${item.icon} relative z-10 transition-all duration-500 group-hover:scale-110`}></i>
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 -translate-x-full group-hover:translate-x-full"></div>
                        </div>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="relative">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-150 transition-all duration-300"></span>
                        <span className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 animate-ping"></span>
                        <span className={`absolute inset-0 w-4 h-4 rounded-full bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300`}></span>
                      </span>
                      <div className="text-xs text-gray-400 uppercase tracking-widest font-medium group-hover:text-cyan-400 transition-colors duration-300">
                        {item.category}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 leading-tight transition-all duration-500 
                      group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300
                      relative
                    ">
                      {item.title}
                      <span className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r ${item.gradient} transition-all duration-700 group-hover:w-full w-0`}></span>
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-all duration-500 relative z-10 group-hover:translate-x-1">
                      {item.desc}
                    </p>

                    {/* Decorative Rings */}
                    <div className="absolute top-4 right-4 w-12 h-12">
                      <div className={`absolute inset-0 border border-cyan-400/0 group-hover:border-cyan-400/20 rounded-full transition-all duration-700 scale-0 group-hover:scale-100`}></div>
                      <div className={`absolute inset-2 border border-cyan-400/0 group-hover:border-cyan-400/10 rounded-full transition-all duration-700 delay-100 scale-0 group-hover:scale-100`}></div>
                      <div className={`absolute inset-4 border border-cyan-400/0 group-hover:border-cyan-400/5 rounded-full transition-all duration-700 delay-200 scale-0 group-hover:scale-100`}></div>
                    </div>

                    {/* Bottom Line */}
                    <div className={`absolute bottom-0 left-8 right-8 h-[2px] bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-all duration-700 scale-x-0 group-hover:scale-x-100 origin-left`}>
                      <div className="absolute right-0 -top-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-300 animate-pulse"></div>
                    </div>

                    {/* Arrow */}
                    <div className="absolute bottom-6 right-6 overflow-hidden">
                      <div className="relative w-8 h-8">
                        <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 transition-all duration-500 scale-0 group-hover:scale-100`}></div>
                        <i className="ri-arrow-right-up-line absolute text-white/20 group-hover:text-white/60 transition-all duration-500 text-xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:translate-x-0 group-hover:-translate-y-1"></i>
                      </div>
                    </div>

                    {/* Corners */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-white/5 group-hover:border-cyan-400/30 transition-all duration-700 rounded-tl-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-white/5 group-hover:border-cyan-400/30 transition-all duration-700 rounded-br-2xl"></div>

                    {/* Holographic Shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-px h-20 bg-gradient-to-b from-cyan-400/30 to-transparent"></div>
          </div>
          <div className="relative inline-block group">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-pink-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            {/* <button className="relative group inline-flex items-center gap-4 text-white font-medium px-10 py-5 rounded-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-400/20">
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500 rounded-full"></span>
              <span className="relative z-10 flex items-center gap-4">
                <span>Explore All Insights</span>
                <span className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                  <i className="ri-arrow-right-line text-sm group-hover:translate-x-0.5 transition-transform duration-300"></i>
                </span>
              </span>
              <span className="absolute inset-0 rounded-full border border-white/5 group-hover:border-cyan-400/30 transition-all duration-500"></span>
            </button> */}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-8px) rotate(0.5deg);
          }
          75% {
            transform: translateY(8px) rotate(-0.5deg);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }

        @keyframes drift {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(20px, -20px) scale(0);
            opacity: 0;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        .rotate-y-3 {
          transform: rotateY(3deg) rotateX(2deg);
        }

        .transform-gpu {
          transform: translateZ(0);
          backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
};

export default Insights;