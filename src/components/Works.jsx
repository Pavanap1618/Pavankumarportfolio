/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "Portfolio Builder App",
    desc: "Designed and developed a full-stack portfolio creation platform that allows users to build, customize, and publish professional portfolios through an intuitive interface with real-time updates and persistent data management.",
    tags: ["React.js", "Tailwind CSS", "Spring Boot", "MySQL"],
    gradient: "from-cyan-400 to-blue-500",
    icon: "ri-pencil-ruler-2-line"
  },
  {
    id: "02",
    title: "Learning Management System",
    desc: "Architected a scalable learning platform with role-based access for administrators, instructors, and students, featuring course management, video delivery, payment integration, coupon management, and learner feedback systems.",
    tags: ["React.js", "Spring Boot", "Razorpay", "REST API"],
    gradient: "from-purple-400 to-pink-500",
    icon: "ri-graduation-cap-line"
  },
  {
    id: "03",
    title: "E-Commerce Application",
    desc: "Built a comprehensive e-commerce solution supporting secure online transactions, order lifecycle management, intelligent delivery scheduling, return processing, and multiple payment methods to enhance customer experience.",
    tags: ["React.js", "Spring Boot", "MySQL", "Razorpay"],
    gradient: "from-orange-400 to-red-500",
    icon: "ri-shopping-bag-3-line"
  },
  {
    id: "04",
    title: "Quiz Platform",
    desc: "Developed a secure assessment platform enabling dynamic quiz creation, difficulty-based evaluations, CSV-driven question management, user authentication, performance tracking, and downloadable result reporting.",
    tags: ["React.js", "Spring Boot", "JWT", "MySQL"],
    gradient: "from-emerald-400 to-teal-500",
    icon: "ri-quiz-line"
  },
];

const Works = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.15 }
    );

    refs.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      className="relative bg-gradient-to-b from-[#0A0A0F] via-[#0F0F12] to-[#0A0A0F] py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto relative">
        {/* Heading */}
        <div className="mb-24 relative">
          <div className="flex items-center gap-6">
            <div className="relative">
              <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                Selected Work
              </h2>
              <div className="absolute -top-4 -right-12 w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-2xl opacity-20"></div>
            </div>
            <div className="hidden md:block w-32 h-[2px] bg-gradient-to-r from-cyan-400 to-transparent"></div>
          </div>
          <p className="text-gray-500 text-lg mt-4 max-w-2xl">
            Crafting digital experiences that blend innovation with precision
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-40">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => (refs.current[index] = el)}
              data-index={index}
              className={`relative ${
                index % 2 === 1 ? "md:pl-20" : "md:pr-20"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Connection Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent hidden md:block"></div>
              
              <div
                className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-1000 ease-out ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-32"
                }`}
              >
                {/* Text Section */}
                <div className={`space-y-8 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  {/* Project Number with Glow */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white/10 to-white/5">
                        {project.id}
                      </div>
                      <div className={`absolute inset-0 blur-2xl opacity-20 bg-gradient-to-r ${project.gradient}`}></div>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
                  </div>

                  {/* Title with Icon */}
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-2xl text-white shadow-lg shadow-cyan-400/20 flex-shrink-0 mt-1`}>
                      <i className={project.icon}></i>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:to-gray-400 transition-all duration-500">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-gray-400 leading-relaxed border-l-2 border-cyan-400/30 pl-6">
                    {project.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="group relative px-5 py-2.5 text-xs font-medium text-white/90 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300 cursor-default overflow-hidden"
                      >
                        <span className="relative z-10">{tag}</span>
                        <span className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></span>
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className="group relative inline-flex items-center gap-3 text-white font-semibold mt-4 px-8 py-4 rounded-full overflow-hidden transition-all duration-500">
                    <span className="relative z-10 flex items-center gap-3">
Explore more                      <i className="ri-arrow-right-line text-xl group-hover:translate-x-2 group-hover:-translate-y-0.5 transition-all duration-300"></i>
                    </span>
                    <span className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></span>
                    <span className="absolute inset-[1px] bg-[#0F0F12] rounded-full group-hover:bg-transparent transition-all duration-500"></span>
                    <span className="absolute inset-0 rounded-full border border-white/10 group-hover:border-transparent transition-all duration-500"></span>
                  </button>
                </div>

                {/* Visual Card - No Stats */}
                <div
                  className={`relative transition-all duration-1000 ease-out ${
                    visibleItems.includes(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  } ${index % 2 === 1 ? "md:order-1" : ""}`}
                >
                  <div className="relative group">
                    {/* Main Card */}
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-white/5 to-white/10 border border-white/10 backdrop-blur-sm transition-all duration-700 group-hover:scale-[1.02]">
                      {/* Animated gradient overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-700`}></div>
                      
                      {/* Pattern overlay */}
                      <div className="absolute inset-0 opacity-5" style={{
                        backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, transparent 70%)`
                      }}></div>

                      {/* Content inside card */}
                      <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
                        {/* Large Icon */}
                        <div className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-6xl text-white shadow-2xl shadow-cyan-400/20 mb-6 transition-all duration-700 group-hover:scale-110 group-hover:rotate-3`}>
                          <i className={project.icon}></i>
                        </div>

                        {/* Project Title inside card */}
                        <h4 className="text-2xl font-bold text-white/80 group-hover:text-white transition-colors duration-300">
                          {project.title}
                        </h4>
                        <p className="text-sm text-gray-500 mt-2 max-w-xs">
                          {project.tags.slice(0, 2).join(" • ")}
                        </p>

                        {/* Animated pattern */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-full h-full opacity-5">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                              <pattern id={`grid-${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
                                <circle cx="10" cy="10" r="1" fill="white" />
                              </pattern>
                              <rect width="100" height="100" fill={`url(#grid-${index})`} />
                            </svg>
                          </div>
                        </div>

                        {/* Floating decorative elements */}
                        <div className="absolute top-8 left-8 w-16 h-16 border border-cyan-400/20 rounded-full animate-pulse"></div>
                        <div className="absolute bottom-8 right-8 w-12 h-12 border border-purple-400/20 rounded-full animate-pulse delay-700"></div>
                        <div className="absolute top-1/2 -left-4 w-4 h-4 bg-cyan-400/30 rounded-full blur-sm animate-pulse"></div>
                        <div className="absolute top-1/3 -right-4 w-6 h-6 bg-purple-400/30 rounded-full blur-sm animate-pulse delay-500"></div>
                      </div>

                      {/* Glow effect on hover */}
                      <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-700 -z-10`}></div>
                    </div>

                    {/* Decorative blur elements */}
                    <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r ${project.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-700`}></div>
                    <div className={`absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r ${project.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-700 delay-150`}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;