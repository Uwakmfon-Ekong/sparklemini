"use client";

import React, { useState, useEffect, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export default function SparkeMini() {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mouse tracking for parallax and interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }));
    setParticles(newParticles);
  }, [currentPage]);

  // Auto-advance from page 2 to page 3 after 4 seconds
  useEffect(() => {
    if (currentPage === 1) {
      const timer = setTimeout(() => {
        setCurrentPage(2);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const copyToClipboard = (): void => {
    navigator.clipboard.writeText(
      "AzRdC4YsgTTd73kxFLdzX2qBSvZ2V5v4G5THzFhEpump",
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const parallaxOffset = (strength: number) => {
    if (typeof window === "undefined") return {};
    return {
      transform: `translate(${(mousePos.x - window.innerWidth / 2) * strength}px, ${(mousePos.y - window.innerHeight / 2) * strength}px)`,
    };
  };
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Quicksand:wght@300;400;600&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(147, 51, 234, 0.8),
                         0 0 40px rgba(236, 72, 153, 0.6),
                         0 0 60px rgba(59, 130, 246, 0.4);
          }
          50% {
            text-shadow: 0 0 30px rgba(147, 51, 234, 1),
                         0 0 60px rgba(236, 72, 153, 0.8),
                         0 0 90px rgba(59, 130, 246, 0.6);
          }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes scrollText {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
        .animate-slideIn { animation: slideIn 1s ease-out forwards; }
        .animate-glow { animation: glow 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-scroll { animation: scrollText 20s linear infinite; }
        
        .glass-morphism {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(147, 51, 234, 0.4);
        }
      `}</style>

      {/* Floating particles background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `twinkle ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Page 1: Mystical Unicorn Introduction */}
      {currentPage === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black via-purple-950 to-black px-4">
          {/* Ambient glow effect */}
          <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent"></div>

          <div className="relative z-10 flex flex-col items-center animate-fadeInUp">
            {/* Unicorn image with magical effects */}
            <div
              className="relative group cursor-pointer"
              onClick={() => setCurrentPage(1)}
            >
              {/* Outer glow rings */}
              <div className="absolute inset-0 -m-12 sm:-m-20 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute inset-0 -m-8 sm:-m-16 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-600 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>

              {/* Main unicorn container */}
              <div className="relative rounded-full bg-transparent w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-500">
                <img
                  src="/introunicorn.png"
                  alt="Sparkle-mini"
                  className="w-full h-full object-cover"
                  style={parallaxOffset(0.02)}
                />

                {/* Sparkle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent"></div>

                {/* Magical particles around unicorn */}
                <div className="absolute top-10 left-10 w-3 h-3 sm:w-4 sm:h-4 bg-yellow-300 rounded-full animate-ping"></div>
                <div
                  className="absolute top-20 right-12 w-2 h-2 sm:w-3 sm:h-3 bg-pink-400 rounded-full animate-ping"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div
                  className="absolute bottom-16 left-16 w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full animate-ping"
                  style={{ animationDelay: "1s" }}
                ></div>
                <div
                  className="absolute bottom-24 right-20 w-1 h-1 sm:w-2 sm:h-2 bg-purple-300 rounded-full animate-ping"
                  style={{ animationDelay: "1.5s" }}
                ></div>
              </div>

              {/* Interactive text */}
              <div className="absolute -bottom-12 sm:-bottom-16 left-1/2 -translate-x-1/2 text-center w-full px-4">
                <p
                  className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 text-base sm:text-xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontFamily: "Quicksand" }}
                >
                  ✨ Touch the magic ✨
                </p>
              </div>
            </div>

            {/* Floating sparkles */}
            <div
              className="absolute top-1/4 left-1/4 animate-float"
              style={{ animationDelay: "0s" }}
            >
              <div className="text-2xl sm:text-4xl">✨</div>
            </div>
            <div
              className="absolute top-1/3 right-1/4 animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="text-xl sm:text-3xl">⭐</div>
            </div>
            <div
              className="absolute bottom-1/4 left-1/3 animate-float"
              style={{ animationDelay: "2s" }}
            >
              <div className="text-2xl sm:text-4xl">💫</div>
            </div>
          </div>
        </div>
      )}

      {/* Page 2: Cosmic Journey */}
      {currentPage === 1 && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-between py-12 sm:py-20 px-4"
          style={{
            background:
              "linear-gradient(to bottom, #0a0118 0%, #1e0a3d 30%, #3d1860 60%, #1a0933 100%)",
          }}
        >
          {/* Starfield */}
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 3 + 2}s`,
              }}
            />
          ))}

          <h1
            className="text-white text-2xl sm:text-4xl md:text-5xl font-light tracking-[0.2em] sm:tracking-[0.3em] animate-fadeInUp text-center"
            style={{ fontFamily: "Orbitron", animationDelay: "0.3s" }}
          >
            IN A GALAXY FAR FAR AWAY..
          </h1>

          {/* Cosmic portal/ship */}
          <div
            className="relative animate-fadeInUp"
            style={{ animationDelay: "0.6s" }}
          >
            {/* Rotating rings */}
            <div className="absolute inset-0 -m-16 sm:-m-24 md:-m-32">
              <div className="absolute inset-0 border-2 sm:border-4 border-pink-500/30 rounded-full animate-spin-slow"></div>
              <div
                className="absolute inset-4 sm:inset-8 border border-purple-400/40 rounded-full"
                style={{ animation: "spin-slow 15s linear infinite reverse" }}
              ></div>
              <div className="absolute inset-8 sm:inset-16 border border-cyan-300/30 rounded-full animate-spin-slow"></div>
            </div>

            {/* Central glow */}
            <div className="absolute inset-0 bg-gradient-radial from-pink-500/40 via-purple-500/20 to-transparent blur-3xl"></div>
            <div className="absolute inset-0 bg-gradient-radial from-cyan-400/30 via-transparent to-transparent blur-2xl animate-pulse"></div>

            {/* Main platform */}
            <div className="relative w-72 sm:w-96 md:w-[500px] h-24 sm:h-32 md:h-40">
              <div className="absolute inset-0 bg-gradient-to-b from-pink-400/20 to-purple-500/30 rounded-full border-2 sm:border-4 border-pink-400 shadow-2xl backdrop-blur-sm">
                {/* Light beams */}
                <div className="absolute inset-x-16 sm:inset-x-24 top-1/2 -translate-y-1/2 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent shadow-lg shadow-pink-400 animate-pulse"></div>
                <div className="absolute inset-x-20 sm:inset-x-32 top-1/2 -translate-y-1/2 h-1 sm:h-2 bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-lg shadow-cyan-300"></div>

                {/* Tech details */}
                <div className="absolute top-3 sm:top-6 left-1/2 -translate-x-1/2 flex gap-4 sm:gap-6 md:gap-10">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400 animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reflection in void */}
            <div className="absolute -bottom-20 sm:-bottom-40 left-0 w-full h-20 sm:h-40 bg-gradient-to-b from-pink-500/10 to-transparent blur-2xl"></div>
          </div>

          <p
            className="text-purple-200 text-base sm:text-xl tracking-wide opacity-80 animate-fadeInUp text-center"
            style={{ fontFamily: "Quicksand", animationDelay: "0.9s" }}
          >
            ..drifting in the void towards a new life.
          </p>
        </div>
      )}

      {/* Page 3: Main Landing Page */}
      {currentPage === 2 && (
        <div
          className="absolute inset-0 overflow-auto"
          style={{
            background:
              "linear-gradient(135deg, #d946ef 0%, #8b5cf6 25%, #3b82f6 50%, #8b5cf6 75%, #d946ef 100%)",
            backgroundSize: "200% 200%",
            animation: "gradient 15s ease infinite",
          }}
        >
          {/* Animated Background Text */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
            <div
              className="absolute top-1/4 whitespace-nowrap animate-scroll"
              style={{
                fontFamily: "Orbitron",
                fontSize: "clamp(3rem, 10vw, 8rem)",
                fontWeight: 900,
              }}
            >
              <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span>
            </div>
            <div
              className="absolute top-1/2 whitespace-nowrap animate-scroll"
              style={{
                fontFamily: "Orbitron",
                fontSize: "clamp(3rem, 10vw, 8rem)",
                fontWeight: 900,
                animationDirection: "reverse",
                animationDuration: "25s",
              }}
            >
              <span className="inline-block px-8">SPARKLE-MINI</span>
              {/* <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span> */}
            </div>
            <div
              className="absolute top-3/4 whitespace-nowrap animate-scroll"
              style={{
                fontFamily: "Orbitron",
                fontSize: "clamp(3rem, 10vw, 8rem)",
                fontWeight: 900,
                animationDuration: "30s",
              }}
            >
              <span className="inline-block px-8">SPARKLE-MINI</span>
              {/* <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span>
              <span className="inline-block px-8">SPARKLE-MINI</span> */}
            </div>
          </div>

          {/* Navigation */}
          <nav className="relative z-10 flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 gap-4 glass-morphism animate-slideIn">
            <div
              className="text-white text-2xl sm:text-3xl md:text-4xl font-black tracking-wider animate-glow"
              style={{ fontFamily: "Orbitron" }}
            >
              $SPARKLE-MINI
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 items-center">
              <div
                className="glass-morphism px-3 sm:px-6 py-2 rounded-lg text-white text-xs sm:text-base font-semibold hover-lift"
                style={{ fontFamily: "Quicksand" }}
              >
                <span className="text-cyan-300">MarketCap:</span> $2.3K
              </div>
              <a
                href="https://pump.fun/coin/AzRdC4YsgTTd73kxFLdzX2qBSvZ2V5v4G5THzFhEpump"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-xs sm:text-base font-bold hover-lift shadow-lg shadow-blue-500/50"
                style={{ fontFamily: "Orbitron" }}
              >
                BUY $SPARKLE-MINI
              </a>
              <a
                href="https://x.com/OnCoin61922"
                className="px-4 sm:px-6 py-2 sm:py-3 glass-morphism text-white rounded-lg font-semibold hover-lift text-sm sm:text-base"
              >
                𝕏
              </a>
            </div>
          </nav>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-8 sm:gap-12 lg:gap-16 px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 max-w-7xl mx-auto">
            {/* Left Side */}
            <div
              className="flex flex-col items-start max-w-2xl space-y-4 sm:space-y-6 lg:space-y-8 animate-slideIn"
              style={{ animationDelay: "0.2s" }}
            >
              <h1
                className=" text-4xl sm:text-6xl lg:text-8xl font-black mb-2 sm:mb-4 animate-glow"
                style={{ fontFamily: "Orbitron" }}
              >
                SPARKLE-MINI
              </h1>

              <button
                className="px-6 sm:px-10 lg:px-12 py-3 sm:py-4 border-2 sm:border-4 border-white text-white text-lg sm:text-xl lg:text-2xl rounded-xl font-bold hover-lift transition-all duration-300 hover:bg-white hover:text-purple-600 shadow-xl"
                style={{ fontFamily: "Orbitron" }}
              >
                EMBRACE ME
              </button>

              <p
                className="text-white text-base sm:text-lg lg:text-xl leading-relaxed drop-shadow-lg"
                style={{ fontFamily: "Quicksand" }}
              >
                Sparkle-mini - a{" "}
                <span className="font-bold text-cyan-300">mystical</span>{" "}
                unicorn on a cosmic journey, now ready to dazzle the crypto
                world! With a{" "}
                <span className="font-bold text-pink-400">glittering</span>{" "}
                presence and an{" "}
                <span className="font-bold text-purple-400">unforgettable</span>{" "}
                personality, Sparkle-mini brings wonder, fun, and excitement to
                your portfolio. Join the adventure and watch the story unfold.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-8 w-full sm:w-auto">
                <div className="glass-morphism px-4 sm:px-6 py-3 rounded-xl">
                  <div className="text-cyan-300 text-xs sm:text-sm font-semibold">
                    Agent Status
                  </div>
                  <div className="text-white text-base sm:text-lg font-bold flex items-center gap-2">
                    <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></span>
                    Online
                  </div>
                </div>
                <div className="glass-morphism px-4 sm:px-6 py-3 rounded-xl">
                  <div className="text-pink-300 text-xs sm:text-sm font-semibold">
                    Version
                  </div>
                  <div className="text-white text-base sm:text-lg font-bold">
                    Alpha 1.1
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Unicorn Image (Unboxed with transparent PNG) */}
            <div
              className="relative animate-fadeInUp w-full max-w-md lg:max-w-none"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="relative group">
                {/* Glowing aura - now more spread out without tight containment */}

                {/* <div className="absolute inset-0 -m-32 bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 blur-3xl opacity-40"></div> */}

                {/* Main image - NO BORDER/FRAME, just the character */}
                <div className="relative w-full lg:w-[600px] mt-10 lg:-mt-20">
                  <img
                    src="/unicorn.png"
                    alt="Sparkle-mini the Unicorn"
                    className="w-full object-contain  scale-110"
                    style={{
                      filter:
                        "drop-shadow(0 0 40px rgba(236,72,153,0.6)) drop-shadow(0 0 80px rgba(147,51,234,0.4))",
                    }}
                  />

                  {/* Floating sparkles around the character */}
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute bg-white rounded-full animate-ping"
                      style={{
                        width: `${Math.random() * 8 + 3}px`,
                        height: `${Math.random() * 8 + 3}px`,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${Math.random() * 2 + 1}s`,
                        boxShadow: "0 0 10px rgba(255, 255, 255, 0.8)",
                      }}
                    />
                  ))}

                  {/* Magical glow particles */}
                  <div
                    className="absolute -top-8 -left-8 text-4xl animate-float"
                    style={{ animationDelay: "0s" }}
                  >
                    🦄
                  </div>
                  <div
                    className="absolute -top-4 -right-8 text-3xl animate-float"
                    style={{ animationDelay: "0.5s" }}
                  >
                    ⭐
                  </div>
                  <div
                    className="absolute -bottom-8 -left-4 text-4xl animate-float"
                    style={{ animationDelay: "1s" }}
                  >
                    💫
                  </div>
                  <div
                    className="absolute -bottom-4 -right-8 text-3xl animate-float"
                    style={{ animationDelay: "1.5s" }}
                  >
                    🪄
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contract Address */}
          <div
            className="relative z-10 flex justify-center pb-8 sm:pb-12 px-4 animate-fadeInUp"
            style={{ animationDelay: "0.6s" }}
          >
            <div
              className="glass-morphism px-4 sm:px-8 py-3 sm:py-4 rounded-2xl cursor-pointer hover-lift group w-full max-w-2xl"
              onClick={copyToClipboard}
            >
              <p
                className="text-white text-xs sm:text-sm font-semibold mb-1 text-center"
                style={{ fontFamily: "Quicksand" }}
              >
                Contract Address
              </p>
              <p className="text-cyan-300 text-sm sm:text-base lg:text-lg font-mono group-hover:text-pink-300 transition-colors break-all text-center">
                AzRdC4YsgTTd73kxFLdzX2qBSvZ2V5v4G5THzFhEpump
              </p>
              <p className="text-white/60 text-xs text-center mt-2">
                {copied ? "✓ Copied!" : "Click to copy"}
              </p>
            </div>
          </div>

          {/* Footer Badge - Updated with Kinovoria */}
          <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 glass-morphism px-4 sm:px-6 py-3 sm:py-4 rounded-2xl text-white/90 space-y-1 hover-lift z-10">
            <p className="text-xs text-cyan-300 font-semibold">Powered by</p>
            <p
              className="text-base sm:text-lg font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent"
              style={{ fontFamily: "Orbitron" }}
            >
              KINOVORIA
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
