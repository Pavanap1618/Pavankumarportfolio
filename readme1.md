/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";

const Loader = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [finalReveal, setFinalReveal] = useState(false);

  useEffect(() => {
    const sequence = [
      "P",
      "A",
      "V",
      "A",
      "N",

      "PAVAN",

      "K",
      "U",
      "M",
      "A",
      "R",

      "KUMAR",

      "PAVAN KUMAR",
    ];

    let index = 0;
    let timer;

    const nextFrame = () => {
      const current = sequence[index];

      if (!current) {
        timer = setTimeout(() => {
          onComplete?.();
        }, 1200);
        return;
      }

      setText(current);

      if (current === "PAVAN KUMAR") {
        setFinalReveal(true);
      }

      index++;

      let delay = 300;

      if (current === "PAVAN") delay = 500;
      if (current === "KUMAR") delay = 500;
      if (current === "PAVAN KUMAR") delay = 1200;

      timer = setTimeout(nextFrame, delay);
    };

    timer = setTimeout(nextFrame, 200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-[99999]">

      {/* Cinematic Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-white/[0.04] blur-[160px]" />

      {/* Film Grain */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Content */}
      <div className="relative flex flex-col items-center">

        <h1
          key={text}
          className={`
            text-white
            uppercase
            font-black
            select-none
            text-center
            ${
              finalReveal
                ? "text-5xl sm:text-7xl md:text-[8rem] tracking-[0.15em] animate-final-title"
                : "text-8xl sm:text-9xl md:text-[12rem] tracking-[0.08em] animate-cinematic-letter"
            }
          `}
        >
          {text}
        </h1>

        {finalReveal && (
          <p
            className="
              mt-6
              text-zinc-500
              text-xs
              uppercase
              tracking-[0.6em]
              animate-subtitle
            "
          >
            FULL STACK DEVELOPER
          </p>
        )}

      </div>

      <style>{`
        @keyframes cinematicLetter {
          0% {
            opacity: 0;
            transform: scale(1.25);
            filter: blur(18px);
          }

          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }
        }

        .animate-cinematic-letter {
          animation: cinematicLetter 0.25s ease-out forwards;
        }

        @keyframes finalTitle {
          0% {
            opacity: 0;
            transform: scale(0.85);
            filter: blur(30px);
            letter-spacing: 0.8em;
          }

          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
            letter-spacing: 0.15em;
          }
        }

        .animate-final-title {
          animation: finalTitle 0.7s cubic-bezier(.16,1,.3,1) forwards;
        }

        @keyframes subtitle {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-subtitle {
          opacity: 0;
          animation: subtitle 0.6s ease forwards;
          animation-delay: 0.2s;
        }
      `}</style>

    </div>
  );
};

export default Loader;   