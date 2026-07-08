/* eslint-disable no-unused-vars */
import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-[#0A0A0A] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20">
        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-3xl font-bold text-white mb-6">
              Built with intention.
            </h3>

            <p className="text-gray-500 leading-relaxed text-sm">
              Designing systems, crafting experiences, and building the future
              through thoughtful digital innovation.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">
              Navigate
            </h4>

            <nav className="space-y-4">
              {["Work", "About", "Process", "Insights", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block text-gray-400 text-sm hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    {item}
                  </a>
                )
              )}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">
              Connect
            </h4>

            <div className="space-y-4">
              {[
                ["LinkedIn", "ri-linkedin-line", "https://www.linkedin.com/in/pavan-kumar-kristapuram-19750a25a"],
                ["GitHub", "ri-github-line", "https://github.com/pavanap1618"],
              ].map(([name, icon, link]) => (
                <a
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-cyan-400 transition-colors duration-300 group"
                >
                  <i
                    className={`${icon} text-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                  ></i>
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 All rights reserved.
          </p>

         
        </div>
      </div>
    </footer>
  );
};

export default Footer;