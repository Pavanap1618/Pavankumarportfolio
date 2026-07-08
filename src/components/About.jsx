/* eslint-disable no-unused-vars */
import React from "react";

const About = () => {
  const skills = [
    "Systems Design",
    "Full-Stack Engineering",
    "UI/UX Innovation",
    "Performance Optimization",
  ];

  const values = [
    {
      icon: "ri-focus-3-line",
      title: "Clarity",
      desc: "Every decision rooted in purpose, every line of code intentional and meaningful.",
    },
    {
      icon: "ri-lightbulb-flash-line",
      title: "Innovation",
      desc: "Pushing boundaries while maintaining elegance, creating solutions that inspire.",
    },
    {
      icon: "ri-rocket-line",
      title: "Impact",
      desc: "Building systems that scale, experiences that resonate, and products that endure.",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen bg-gradient-to-b from-black via-slate-950 to-slate-900 py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Building the Future,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mt-2">
              One System at a Time
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500"></div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              I architect digital experiences that merge technical precision with
              human intuition, creating systems that feel effortless yet powerful.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              With a foundation in systems thinking and a passion for elegant
              solutions, I approach every project as an opportunity to push
              boundaries and redefine what’s possible.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-4 pt-6">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-cyan-400/50 transition duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900">
              <img
src="https://public.readdy.ai/ai/img_res/2bf17684399a7a83400404372ef87df6.jpg"                alt="About"
                className="w-full h-full object-cover object-top opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            </div>

            {/* Experience Card */}
            {/* <div className="absolute -bottom-8 -right-8 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
              
            </div> */}
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          {values.map((item, i) => (
            <div
              key={i}
              className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-500"
            >
              <div className="w-14 h-14 flex items-center justify-center mb-6 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-xl group-hover:scale-110 transition duration-300">
                <i className={`${item.icon} text-3xl text-cyan-400`}></i>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;