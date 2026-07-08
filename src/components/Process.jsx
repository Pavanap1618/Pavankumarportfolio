/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";

const Process = () => {
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      id: "01",
      title: "Discovery & Strategy",
      desc: "Deep dive into understanding the problem space, user needs, and business objectives. I map out the landscape, identify opportunities, and define a strategic direction.",
    },
    {
      id: "02",
      title: "Architecture & Design",
      desc: "Crafting the blueprint for success through systems thinking and elegant design. Scalable solutions meet intuitive interfaces.",
    },
    {
      id: "03",
      title: "Development & Iteration",
      desc: "Building with precision using modern technologies and best practices. Continuous iteration ensures solutions evolve with feedback.",
    },
    {
      id: "04",
      title: "Launch & Evolution",
      desc: "Deploying with confidence, optimizing performance, and ensuring long-term relevance through continuous improvement.",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("process");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      const currentProgress = Math.min(
        Math.max((-rect.top / totalScrollable) * 100, 0),
        100
      );

      setProgress(currentProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="process"
      className="relative bg-[#0A0A0D] py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            How I Work
          </h2>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A systematic approach to transforming ideas into reality
          </p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative">
          {/* Base Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block bg-white/10"></div>

          {/* Animated Progress Line */}
          <div
            className="absolute left-1/2 top-0 w-1 -translate-x-1/2 hidden md:block bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400 transition-all duration-200"
            style={{
              height: `${progress}%`,
            }}
          ></div>

          {/* Moving White Orb */}
          <div
            className="absolute left-1/2 hidden md:block -translate-x-1/2 z-20 transition-all duration-200"
            style={{
              top: `${progress}%`,
            }}
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute w-4 h-4 rounded-full bg-white shadow-[0_0_25px_rgba(255,255,255,1)]"></div>
              <div className="absolute w-8 h-8 rounded-full border border-cyan-400/50 animate-ping"></div>
            </div>
          </div>

          <div className="space-y-32">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;

              /* Step activation based on scroll percentage */
              const triggerPoint = (index / (steps.length - 1)) * 100;
              const isActive = progress >= triggerPoint;

              return (
                <div
                  key={step.id}
                  className="relative grid md:grid-cols-2 gap-12 items-center"
                >
                  {/* LEFT / RIGHT CARD */}
                  <div
                    className={`${
                      isEven
                        ? "md:text-right md:pr-16"
                        : "md:col-start-2 md:pl-16"
                    }`}
                  >
                    <div
                      className={`inline-block p-8 rounded-2xl transition-all duration-700 ${
                        isEven ? "md:ml-auto" : ""
                      } ${
                        isActive
                          ? "bg-white/10 border border-cyan-400/50 shadow-[0_0_35px_rgba(34,211,238,0.15)]"
                          : "bg-white/5 border border-white/10"
                      }`}
                    >
                      <div className="text-sm text-cyan-400 font-bold uppercase tracking-widest mb-4">
                        {step.id}
                      </div>

                      <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                        {step.title}
                      </h3>

                      <p className="text-gray-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* STATIC NODE POINTS */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                    <div className="relative w-6 h-6">
                      <div
                        className={`absolute inset-0 rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-gradient-to-br from-cyan-400 to-purple-500 scale-100"
                            : "bg-white/10 scale-75"
                        }`}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;