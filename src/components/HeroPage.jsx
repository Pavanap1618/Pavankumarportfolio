/* eslint-disable react-hooks/purity */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import logo from "../assets/Pavankumarlogo.png";

const HeroPage = () => {
  const [scrollY, setScrollY] = useState(0);

  // Cursor Position
  const [cursor, setCursor] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const moveCursor = (e) => {
      setCursor({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  /* Hero content moves DOWN + fades */
  const fadeOut = Math.max(1 - scrollY / 700, 0);
  const scaleDown = Math.max(1 - scrollY / 5000, 0.92);
  const moveDown = scrollY * 0.35;

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 cursor-none">

      {/* BIG CUSTOM CURSOR */}
      <div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          transform: `translate(${cursor.x - 40}px, ${cursor.y - 40}px)`,
        }}
      >
        <div className="w-20 h-20 rounded-full bg-cyan-400/20 border border-cyan-300/40 backdrop-blur-md shadow-[0_0_40px_rgba(34,211,238,0.8)] animate-pulse"></div>
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,217,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.15)_1px,transparent_1px)] bg-[size:100px_100px]" />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Animated Blue Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(45)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-cyan-400/70 animate-[floatParticle_linear_infinite]"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 10 + 8}s`,
              animationDelay: `${Math.random() * 5}s`,
              boxShadow: "0 0 12px rgba(34,211,238,0.8)",
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <div
        className="absolute top-8 left-8 md:top-12 md:left-16 z-50"
        style={{
          transform: `translateY(${moveDown * 0.3}px)`,
          opacity: fadeOut,
        }}
      >
        <img
          src={logo}
          alt="PK Logo"
          className="h-10 md:h-25 w-auto object-contain"
        />
      </div>

      {/* Main Content */}
      <div
        className="relative z-20 text-center px-6 max-w-6xl"
        style={{
          opacity: fadeOut,
          transform: `translateY(${moveDown}px) scale(${scaleDown})`,
        }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold leading-tight mb-8">
          <span className="block text-white">Crafting Digital</span>
          <span className="block text-cyan-400 mt-2">Experiences</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light max-w-3xl mx-auto mb-12 leading-relaxed">
          Building intelligent systems and immersive interfaces that bridge
          vision with execution
        </p>

        {/* Buttons + Scroll Indicator */}
        <div className="flex flex-col items-center justify-center gap-8 mt-10">

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button className="px-10 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-all duration-300">
              Explore Work
            </button>

            <button className="px-10 py-4 bg-transparent text-white font-semibold rounded-full border border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              Get in Touch
            </button>
          </div>

          {/* Scroll Indicator */}
          <div
            className="flex flex-col items-center gap-3"
            style={{
              transform: `translateY(-${scrollY * 1.2}px)`,
              opacity: Math.max(1 - scrollY / 250, 0),
            }}
          >
            <span className="text-xs text-gray-400 uppercase tracking-[0.35em]">
              Scroll
            </span>

            <div className="w-[1px] h-16 bg-gradient-to-t from-transparent via-white/70 to-white relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-full h-5 bg-white animate-[scrollRise_1.5s_ease-in-out_infinite]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style>
        {`
          @keyframes scrollRise {
            0% {
              transform: translateY(100%);
              opacity: 0;
            }

            30% {
              opacity: 1;
            }

            100% {
              transform: translateY(-250%);
              opacity: 0;
            }
          }

          @keyframes floatParticle {
            0% {
              transform: translateY(0px) translateX(0px) scale(1);
              opacity: 0;
            }

            10% {
              opacity: 1;
            }

            50% {
              transform: translateY(-120px) translateX(40px) scale(1.8);
              opacity: 0.9;
            }

            100% {
              transform: translateY(-250px) translateX(-60px) scale(0.4);
              opacity: 0;
            }
          }
        `}
      </style>
    </section>
  );
};

export default HeroPage;  