/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";

const Intro = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center px-6 md:px-12 lg:px-24 py-28"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full animate-pulse"></div>

        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>

        {/* Grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,217,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.12)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT CONTENT */}
        <div
          className={`transition-all duration-1000 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-20"
          }`}
        >
          <p className="text-cyan-400 uppercase tracking-[0.4em] text-sm mb-6">
            Introduction
          </p>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-8">
            Hi, I'm{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.8)]">
              Pavan Kumar
            </span>
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl">
            A Full Stack Java Developer crafting futuristic digital systems,
            immersive user interfaces, and scalable enterprise applications
            powered by modern technologies.
          </p>

          <p className="text-gray-500 leading-relaxed mb-10 max-w-2xl">
            I blend clean architecture with premium design experiences to build
            products that feel powerful, elegant, and unforgettable.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-4">
            {[
              "React.js",
              "Spring Boot",
              "Java",
              "Tailwind CSS",
              "MySQL",
            ].map((skill, index) => (
              <span
                key={skill}
                className="px-5 py-3 border border-white/10 rounded-full text-sm text-gray-300 backdrop-blur-sm bg-white/5 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition-all duration-500"
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE CARD */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-20"
          }`}
        >
          <div className="relative w-full max-w-md mx-auto">
            
            {/* Glow */}
            <div className="absolute inset-0 rounded-[40px] bg-cyan-400/20 blur-3xl animate-pulse"></div>

            {/* Glass Card */}
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 shadow-[0_0_80px_rgba(0,255,255,0.08)] hover:scale-[1.02] transition-all duration-700">
              
              <div className="space-y-10">
                <div>
                  <p className="text-gray-500 text-sm mb-2">Role</p>
                  <h3 className="text-3xl font-bold text-white">
                    Full Stack Developer
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-2">Specialization</p>
                  <h3 className="text-3xl font-bold text-white">
                    Enterprise Web Systems
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-2">Mission</p>
                  <h3 className="text-3xl font-bold text-cyan-400">
                    Build. Scale. Dominate.
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HUGE GOAT TEXT ANIMATION */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full overflow-hidden pointer-events-none">
        <h1
          className={`text-center text-[13vw] md:text-[10vw] font-black uppercase tracking-[0.15em]
          bg-gradient-to-r from-cyan-400 via-white to-cyan-400 bg-clip-text text-transparent
          transition-all duration-[1800ms]
          ${
            visible
              ? "opacity-10 scale-100 translate-y-0"
              : "opacity-0 scale-150 translate-y-20"
          }`}
          style={{
            textShadow: "0 0 40px rgba(34,211,238,0.4)",
            animation: "goatFloat 6s ease-in-out infinite",
          }}
        >
          PAVAN KUMAR
        </h1>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(35)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-cyan-400/60"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatParticle ${
                Math.random() * 10 + 10
              }s linear infinite`,
              boxShadow: "0 0 10px rgba(34,211,238,0.9)",
            }}
          />
        ))}
      </div>

      {/* Custom Animation */}
      <style>
        {`
          @keyframes goatFloat {
            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-18px);
            }

            100% {
              transform: translateY(0px);
            }
          }

          @keyframes floatParticle {
            0% {
              transform: translateY(0px) scale(0.5);
              opacity: 0;
            }

            10% {
              opacity: 1;
            }

            50% {
              transform: translateY(-120px) scale(1.4);
              opacity: 0.8;
            }

            100% {
              transform: translateY(-260px) scale(0.2);
              opacity: 0;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Intro;