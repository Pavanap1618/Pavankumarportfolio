/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useRef, useCallback } from "react";

const Loader = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [finalReveal, setFinalReveal] = useState(false);
  const [started, setStarted] = useState(false);
  const [particles, setParticles] = useState([]);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [energyPulse, setEnergyPulse] = useState(0);
  const [colorShift, setColorShift] = useState(0);
  const containerRef = useRef(null);
  const particlesGenerated = useRef(false);
  const animationFrameRef = useRef();

  // Track mouse for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate SPECTACULAR particles with 3D properties
  useEffect(() => {
    if (!started || particlesGenerated.current) return;
    
    const particleCount = 150; // More particles!
    const newParticles = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 80 + 10;
      newParticles.push({
        x: 50 + Math.cos(angle) * radius * 0.3,
        y: 50 + Math.sin(angle) * radius * 0.3,
        z: (Math.random() - 0.5) * 100, // 3D depth
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        speedZ: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.7 + 0.3,
        delay: Math.random() * 2,
        duration: 6 + Math.random() * 8,
        hue: Math.random() * 360,
        orbitAngle: angle,
        orbitSpeed: (Math.random() - 0.5) * 0.02,
        orbitRadius: radius,
        trail: [],
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }
    setParticles(newParticles);
    particlesGenerated.current = true;
  }, [started]);

  // Advanced glow pulse with color cycling
  useEffect(() => {
    if (!started) return;
    
    let lastUpdate = performance.now();
    
    const updateEffects = (currentTime) => {
      const delta = currentTime - lastUpdate;
      
      if (delta >= 50) {
        lastUpdate = currentTime;
        
        // Glow intensity with sine wave
        setGlowIntensity(prev => {
          const newVal = 0.5 + 0.5 * Math.sin(currentTime / 2000);
          return Math.max(0.3, Math.min(1, newVal));
        });
        
        // Color shifting
        setColorShift(currentTime / 5000);
        
        // Energy pulse
        setEnergyPulse(prev => (prev + 0.02) % 1);
      }
      
      animationFrameRef.current = requestAnimationFrame(updateEffects);
    };
    
    animationFrameRef.current = requestAnimationFrame(updateEffects);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [started]);

  // Particle animation with 3D rotation and trails
  useEffect(() => {
    if (!started || particles.length === 0) return;

    let animationId;
    let lastTime = performance.now();

    const animateParticles = (currentTime) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setParticles(prevParticles => {
        return prevParticles.map(p => {
          // 3D orbit motion
          const newOrbitAngle = p.orbitAngle + p.orbitSpeed * delta * 60;
          const newX = 50 + Math.cos(newOrbitAngle) * p.orbitRadius * 0.3 + Math.sin(currentTime / 3000 + p.pulseOffset) * 3;
          const newY = 50 + Math.sin(newOrbitAngle) * p.orbitRadius * 0.3 + Math.cos(currentTime / 4000 + p.pulseOffset) * 3;
          
          // Z-axis oscillation
          const newZ = p.z + Math.sin(currentTime / 2000 + p.pulseOffset) * 20;
          
          // Size pulsing
          const sizePulse = 1 + 0.3 * Math.sin(currentTime / 1500 + p.pulseOffset);
          
          // Update trail
          const trail = p.trail || [];
          trail.push({ x: newX, y: newY, z: newZ });
          if (trail.length > 8) trail.shift();

          return {
            ...p,
            x: newX,
            y: newY,
            z: newZ,
            orbitAngle: newOrbitAngle,
            size: p.size * sizePulse,
            trail,
            opacity: 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(currentTime / 2000 + p.pulseOffset)),
          };
        });
      });

      animationId = requestAnimationFrame(animateParticles);
    };

    animationId = requestAnimationFrame(animateParticles);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [started, particles.length]);

  // Main animation sequence with spectacular effects
  useEffect(() => {
    if (!started) return;

    const sequence = [
      { text: "⚡", delay: 300 },
      { text: "P", delay: 300 },
      { text: "A", delay: 300 },
      { text: "V", delay: 300 },
      { text: "A", delay: 300 },
      { text: "N", delay: 300 },
      { text: "PAVAN", delay: 600 },
      { text: "⚡", delay: 300 },
      { text: "K", delay: 300 },
      { text: "U", delay: 300 },
      { text: "M", delay: 300 },
      { text: "A", delay: 300 },
      { text: "R", delay: 300 },
      { text: "KUMAR", delay: 600 },
      { text: "✨", delay: 400 },
      { text: "PAVAN KUMAR", delay: 1500 },
    ];

    let index = 0;
    let timer;

    const nextFrame = () => {
      if (index >= sequence.length) {
        timer = setTimeout(() => {
          onComplete?.();
        }, 2000);
        return;
      }

      const item = sequence[index];
      setText(item.text);
      
      if (item.text === "PAVAN KUMAR") {
        setFinalReveal(true);
      }

      index++;
      timer = setTimeout(nextFrame, item.delay);
    };

    timer = setTimeout(nextFrame, 200);

    return () => clearTimeout(timer);
  }, [started, onComplete]);

  const handleClick = () => {
    // Burst effect on click
    setParticles(prev => {
      return prev.map(p => ({
        ...p,
        orbitRadius: p.orbitRadius + 20,
        speedX: (Math.random() - 0.5) * 2,
        speedY: (Math.random() - 0.5) * 2,
      }));
    });
    setStarted(true);
  };

  // Calculate holographic color
  const getHolographicColor = (offset = 0) => {
    const hue = (colorShift * 360 + offset) % 360;
    return `hsl(${hue}, 100%, 70%)`;
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-[99999]"
      style={{
        background: `
          radial-gradient(ellipse at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
            rgba(20, 20, 40, 0.8), 
            rgba(0, 0, 0, 0.95)
          )
        `
      }}
    >
      {/* BACKGROUND GALAXY EFFECT */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(200)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              background: `rgba(255,255,255,${Math.random() * 0.3})`,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + 's',
            }}
          />
        ))}
      </div>

      {/* DYNAMIC ENERGY RINGS */}
      {started && [...Array(3)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/10"
          style={{
            width: 200 + energyPulse * 400 + i * 100 + 'px',
            height: 200 + energyPulse * 400 + i * 100 + 'px',
            borderColor: `hsla(${colorShift * 360 + i * 120}, 80%, 60%, ${0.1 + energyPulse * 0.15})`,
            transform: `translate(-50%, -50%) scale(${1 + Math.sin(energyPulse * Math.PI * 2 + i) * 0.1})`,
            left: '50%',
            top: '50%',
            animation: `pulse-ring ${2 + i}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* HOLOGRAPHIC PRISM EFFECT */}
      <div 
        className="absolute w-[1200px] h-[1200px] rounded-full blur-[150px]"
        style={{
          background: `conic-gradient(from ${colorShift * 360}deg, 
            rgba(255,0,255,0.05), 
            rgba(0,255,255,0.05), 
            rgba(255,255,0,0.05), 
            rgba(255,0,255,0.05)
          )`,
          transform: `translate(-50%, -50%) rotate(${colorShift * 360}deg)`,
          left: '50%',
          top: '50%',
        }}
      />

      {/* MAIN GLOW WITH COLOR SHIFT */}
      <div 
        className="absolute w-[1000px] h-[1000px] rounded-full blur-[200px] transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, 
            ${getHolographicColor(0)}${Math.floor(0.04 + glowIntensity * 0.08)}, 
            ${getHolographicColor(60)}${Math.floor(0.02 + glowIntensity * 0.04)}, 
            transparent
          )`,
          transform: `scale(${1 + glowIntensity * 0.5}) translate(${(mousePosition.x - 0.5) * 20}%, ${(mousePosition.y - 0.5) * 20}%)`,
        }}
      />

      {/* PARTICLE SYSTEM WITH 3D AND TRAILS */}
      {started && particles.map((particle, i) => (
        <React.Fragment key={i}>
          {/* Particle trail */}
          {particle.trail && particle.trail.map((pos, idx) => (
            <div
              key={`trail-${idx}`}
              className="absolute rounded-full"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: `${particle.size * (1 - idx / particle.trail.length) * 0.5}px`,
                height: `${particle.size * (1 - idx / particle.trail.length) * 0.5}px`,
                background: `radial-gradient(circle, 
                  ${getHolographicColor(particle.hue + idx * 10)}${0.3 * (1 - idx / particle.trail.length)}, 
                  transparent
                )`,
                transform: `scale(${1 - idx / particle.trail.length})`,
                filter: `blur(${idx * 0.5}px)`,
                pointerEvents: 'none',
              }}
            />
          ))}
          
          {/* Main particle */}
          <div
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `radial-gradient(circle, 
                ${getHolographicColor(particle.hue)}, 
                ${getHolographicColor(particle.hue + 60)}${particle.opacity * 0.5}
              )`,
              animation: `floatParticle ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
              boxShadow: `0 0 ${particle.size * 4}px ${getHolographicColor(particle.hue)}${particle.opacity * 0.3},
                          0 0 ${particle.size * 8}px ${getHolographicColor(particle.hue + 60)}${particle.opacity * 0.1}`,
              transform: `scale(${1 + 0.2 * Math.sin(Date.now() / 1000 + particle.pulseOffset)})`,
              filter: `blur(${(1 - particle.opacity) * 0.5}px)`,
              zIndex: Math.floor(particle.z + 50),
            }}
          />
        </React.Fragment>
      ))}

      {/* LENS FLARE EFFECT */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 100 + i * 50 + 'px',
              height: 100 + i * 50 + 'px',
              background: `radial-gradient(circle, 
                ${getHolographicColor(i * 90)}0.1, 
                transparent 70%
              )`,
              transform: `translate(${Math.cos(i * 1.5) * 80}px, ${Math.sin(i * 1.5) * 80}px) scale(${1 + 0.2 * Math.sin(Date.now() / 2000 + i)})`,
              filter: 'blur(20px)',
            }}
          />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="relative flex flex-col items-center z-10">
        {!started ? (
          // SPECTACULAR ENTRANCE BUTTON
          <div
            onClick={handleClick}
            className="group cursor-pointer flex flex-col items-center select-none"
          >
            <div className="relative">
              {/* Multiple energy rings */}
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border"
                  style={{
                    inset: `-${40 + i * 30}px`,
                    borderColor: `${getHolographicColor(i * 90)}0.1`,
                    animation: `spin-ring ${4 + i * 0.5}s linear infinite`,
                    borderWidth: `${1 + i * 0.5}px`,
                  }}
                />
              ))}
              
              <div
                className="
                  relative
                  px-16
                  py-8
                  rounded-full
                  bg-gradient-to-r
                  from-white/5
                  via-white/15
                  to-white/5
                  border
                  border-white/20
                  transition-all
                  duration-700
                  backdrop-blur-3xl
                  group-hover:border-white/60
                  group-hover:scale-110
                  group-hover:shadow-[0_0_100px_rgba(255,215,0,0.2)]
                  animate-clickPulse
                  overflow-hidden
                "
              >
                {/* Holographic shimmer */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                
                <h1
                  className="
                    relative
                    text-transparent
                    bg-clip-text
                    bg-gradient-to-r
                    from-yellow-400
                    via-pink-400
                    to-cyan-400
                    uppercase
                    font-black
                    text-3xl
                    md:text-5xl
                    tracking-[0.5em]
                    group-hover:tracking-[0.7em]
                    transition-all
                    duration-700
                    animate-gradient-shift
                  "
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                >
                  ⚡ ENTER ⚡
                </h1>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-3">
              <p className="bg-clip-text bg-gradient-to-r from-zinc-400 via-white to-zinc-400 uppercase tracking-[0.5em] text-xs font-light animate-pulse-slow">
                The Future Awaits
              </p>
              <div className="flex gap-3">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: getHolographicColor(i * 120),
                      animation: `pulse-dot ${1.5 + i * 0.3}s ease-in-out infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          // SPECTACULAR TITLE SEQUENCE
          <>
            <div className="relative">
              {/* Holographic background rings */}
              {finalReveal && (
                <>
                  <div className="absolute inset-[-150px] rounded-full blur-3xl animate-pulse-slow">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                  </div>
                  <div 
                    className="absolute inset-[-250px] rounded-full blur-3xl animate-pulse-slower"
                    style={{
                      background: `conic-gradient(from ${colorShift * 360}deg, 
                        transparent, 
                        ${getHolographicColor(0)}0.05, 
                        ${getHolographicColor(120)}0.05, 
                        ${getHolographicColor(240)}0.05, 
                        transparent
                      )`,
                    }}
                  />
                </>
              )}
              
              <h1
                key={text}
                className={`
                  relative
                  text-transparent
                  bg-clip-text
                  bg-gradient-to-r
                  from-yellow-300
                  via-pink-300
                  to-cyan-300
                  uppercase
                  font-black
                  select-none
                  text-center
                  transition-all
                  duration-300
                  ${finalReveal
                    ? "text-5xl sm:text-7xl md:text-[10rem] tracking-[0.15em] animate-final-title"
                    : "text-8xl sm:text-9xl md:text-[16rem] tracking-[0.05em] animate-cinematic-letter"
                  }
                `}
                style={{
                  backgroundSize: '200% 200%',
                  animation: finalReveal ? 'final-title 0.9s ease-out forwards, gradient-shift 3s ease-in-out infinite' : 'cinematic-letter 0.35s ease-out forwards',
                  textShadow: finalReveal 
                    ? `0 0 60px ${getHolographicColor(0)}0.3, 0 0 120px ${getHolographicColor(60)}0.1`
                    : 'none',
                }}
              >
                {text}
              </h1>
            </div>

            {finalReveal && (
              <>
                <p
                  className="
                    mt-8
                    text-transparent
                    bg-clip-text
                    bg-gradient-to-r
                    from-zinc-300
                    via-white
                    to-zinc-300
                    text-sm
                    md:text-lg
                    uppercase
                    tracking-[1em]
                    md:tracking-[1.5em]
                    animate-subtitle
                    font-light
                    relative
                  "
                >
                  <span className="absolute inset-0 blur-md bg-gradient-to-r from-zinc-300 via-white to-zinc-300 opacity-30" />
                  Full Stack Developer
                </p>
                
                {/* Animated decorative line */}
                <div className="mt-6 flex items-center gap-4 animate-subtitle" style={{ animationDelay: '0.4s' }}>
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent animate-line-grow" style={{ width: '60px' }} />
                  <div 
                    className="w-2 h-2 rounded-full animate-pulse-slow"
                    style={{ background: getHolographicColor(0) }}
                  />
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent animate-line-grow" style={{ width: '60px', animationDirection: 'reverse' }} />
                </div>

                {/* Portfolio entry indicator with particle effect */}
                <div className="mt-10 flex items-center gap-3 animate-subtitle" style={{ animationDelay: '0.6s' }}>
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-[1px]"
                      style={{
                        width: '10px',
                        background: getHolographicColor(i * 90),
                        animation: `pulse-line ${1 + i * 0.2}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                  <span className="text-zinc-500 text-[10px] tracking-[0.4em] uppercase font-light animate-pulse-slow">
                    ◈ Entering ◈
                  </span>
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-[1px]"
                      style={{
                        width: '10px',
                        background: getHolographicColor(i * 90 + 180),
                        animation: `pulse-line ${1 + i * 0.2}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(2); }
        }

        @keyframes spin-ring {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse-ring {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.1; }
        }

        @keyframes cinematic-letter {
          0% {
            opacity: 0;
            transform: scale(1.5) rotateX(20deg) perspective(500px);
            filter: blur(40px);
            letter-spacing: 0.5em;
          }
          60% {
            opacity: 0.8;
            transform: scale(0.95) rotateX(-5deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotateX(0);
            filter: blur(0);
            letter-spacing: 0.05em;
          }
        }

        @keyframes final-title {
          0% {
            opacity: 0;
            transform: scale(0.5) rotateY(30deg) perspective(1000px);
            filter: blur(50px);
            letter-spacing: 2em;
          }
          40% {
            opacity: 0.5;
            transform: scale(1.1) rotateY(-5deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotateY(0);
            filter: blur(0);
            letter-spacing: 0.15em;
          }
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        @keyframes pulse-line {
          0%, 100% { opacity: 0.2; transform: scaleX(0.5); }
          50% { opacity: 1; transform: scaleX(1); }
        }

        @keyframes line-grow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        .animate-line-grow {
          animation: line-grow 1s ease-out forwards;
        }

        .animate-gradient-shift {
          animation: gradient-shift 3s ease-in-out infinite;
        }

        .animate-cinematic-letter {
          animation: cinematic-letter 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-final-title {
          animation: final-title 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes subtitle {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.9) rotateX(-10deg);
            filter: blur(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0);
            filter: blur(0);
          }
        }

        .animate-subtitle {
          opacity: 0;
          animation: subtitle 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes clickPulse {
          0% {
            transform: scale(1);
            box-shadow: 0 0 0 rgba(255,215,0,0);
          }
          50% {
            transform: scale(1.03);
            box-shadow: 0 0 80px rgba(255,215,0,0.1);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 rgba(255,215,0,0);
          }
        }

        .animate-clickPulse {
          animation: clickPulse 2.5s ease-in-out infinite;
        }

        @keyframes floatParticle {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -25px) scale(1.3);
          }
          50% {
            transform: translate(-10px, 20px) scale(0.7);
          }
          75% {
            transform: translate(15px, 10px) scale(1.2);
          }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .animate-pulse-slow {
          animation: pulse-slow 2.5s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Loader;