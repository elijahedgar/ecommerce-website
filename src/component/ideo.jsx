import { useState, useEffect } from "react";

function VideoPart() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-screen mt-24 overflow-hidden bg-black">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-orange-900/20 animate-pulse"
        style={{ animationDuration: "8s" }}
      ></div>

      {/* Video with parallax effect */}
      <div
        className="absolute top-0 left-0 w-full h-full transition-transform duration-100 ease-out"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(1.1)`,
        }}
      >
        <video
          src="/stock-footage-phone-screen-hands-and-online-shopping-for-clothes-choice-and-fashion-decision-in-e-commerce.webm"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-70"
        />
      </div>

      {/* Dynamic gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>

      {/* Animated borders */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-pulse"></div>
        <div
          className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 15}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-6 z-10">
        {/* Title */}
        <div
          className={`transform transition-all duration-[1500ms] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <h1 className="text-6xl md:text-8xl font-black text-center mb-6 leading-tight">
            <span
              className="inline-block bg-gradient-to-r from-pink-400 via-purple-400 to-orange-400 bg-clip-text text-transparent drop-shadow-2xl animate-pulse"
              style={{ animationDuration: "3s" }}
            >
              Discover the Future
            </span>
            <br />
            <span className="inline-block bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl">
              of Fashion
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className={`transform transition-all duration-[1500ms] delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <p className="text-xl md:text-3xl text-center mb-10 font-light tracking-wide backdrop-blur-sm bg-white/5 px-8 py-4 rounded-full border border-white/10">
            Shop your favorite trends{" "}
            <span className="italic font-semibold text-pink-300">
              effortlessly
            </span>
          </p>
        </div>

        {/* CTA Button */}
        <div
          className={`transform transition-all duration-[1500ms] delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <button className="group relative px-12 py-5 text-lg font-bold overflow-hidden rounded-full transition-all duration-500 hover:scale-110">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 transition-all duration-500 group-hover:scale-150"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

            <span className="relative z-10 flex items-center gap-3">
              Start Shopping
              <svg
                className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>

            <div className="absolute inset-0 rounded-full blur-xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 opacity-0 group-hover:opacity-70 transition-opacity duration-500 -z-10"></div>
          </button>
        </div>

        {/* Floating badges */}
        <div
          className={`mt-16 flex gap-8 transform transition-all duration-[1500ms] delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          {["Free Shipping", "Easy Returns", "24/7 Support"].map((badge, i) => (
            <div
              key={i}
              className="backdrop-blur-md bg-white/10 px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 hover:scale-110 transition-all duration-300 cursor-default"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <span className="text-sm font-semibold tracking-wider">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 transform transition-all duration-[1500ms] delay-1000 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-2 animate-bounce cursor-pointer hover:scale-110 transition-transform">
          <span className="text-sm font-light tracking-widest text-white/70">
            SCROLL
          </span>
          <svg
            className="w-6 h-6 text-white/70"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          25% {
            transform: translateY(-20px) translateX(10px) rotate(5deg);
          }
          50% {
            transform: translateY(-40px) translateX(-10px) rotate(-5deg);
          }
          75% {
            transform: translateY(-20px) translateX(5px) rotate(3deg);
          }
        }
      `}</style>
    </div>
  );
}

export default VideoPart;
