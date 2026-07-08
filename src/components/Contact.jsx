/* eslint-disable no-unused-vars */
import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-black flex items-center justify-center px-6 py-32"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.05)_0%,transparent_70%)]"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8">
          <span className="block text-white">Let's Build</span>
          <span className="block text-cyan-400 mt-2">
            Something Remarkable
          </span>
        </h2>

        {/* Subtext */}
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed">
          Open to meaningful collaborations, ambitious projects, and
          forward-thinking partnerships that push boundaries.
        </p>

        {/* Main CTA */}
        <a
  href="https://wa.me/919390486148?text=Hi%20Pavan,%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect."
  target="_blank"
  rel="noopener noreferrer"
  className="group relative inline-flex items-center justify-center px-16 py-5 bg-white text-black text-lg font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] mb-12"
>
  <span className="relative z-10 flex items-center gap-3">
    Start a Conversation
    <i className="ri-arrow-right-line text-2xl group-hover:translate-x-1 transition-transform duration-300"></i>
  </span>
</a>
        {/* Social / Contact */}
        <div className="flex items-center justify-center gap-8 flex-wrap">
          <a
            href="mailto:pk5059407@gmail.com"
            className="group flex items-center gap-3 text-gray-500 hover:text-cyan-400 transition-colors duration-300"
          >
            <i className="ri-mail-line text-xl"></i>
            <span className="text-sm relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-cyan-400 after:transition-all after:duration-300 group-hover:after:w-full">
              pk5059407@example.com
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/pavan-kumar-kristapuram-19750a25a"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-gray-500 hover:text-cyan-400 transition-colors duration-300"
          >
            <i className="ri-linkedin-line text-xl"></i>
            <span className="text-sm relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-cyan-400 after:transition-all after:duration-300 group-hover:after:w-full">
              LinkedIn
            </span>
          </a>

          <a
            href="https://github.com/pavanap1618"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-gray-500 hover:text-cyan-400 transition-colors duration-300"
          >
            <i className="ri-github-line text-xl"></i>
            <span className="text-sm relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-cyan-400 after:transition-all after:duration-300 group-hover:after:w-full">
              Github
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;