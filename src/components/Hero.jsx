export default function Hero() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .hero-root {
          font-family: 'DM Sans', sans-serif;
        }

       
        .grain::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 50;
          opacity: 0.35;
        }

        
        @keyframes mesh-shift {
          0%   { transform: translate(0%, 0%)   scale(1); }
          33%  { transform: translate(4%, -6%)  scale(1.05); }
          66%  { transform: translate(-5%, 4%)  scale(0.97); }
          100% { transform: translate(0%, 0%)   scale(1); }
        }
        .mesh-blob {
          animation: mesh-shift 12s ease-in-out infinite;
        }
        .mesh-blob-2 {
          animation: mesh-shift 16s ease-in-out infinite reverse;
        }
        .mesh-blob-3 {
          animation: mesh-shift 10s ease-in-out infinite 4s;
        }

      
        @keyframes text-shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .shimmer-text {
          background: linear-gradient(
            90deg,
            #4ade80 0%,
            #60a5fa 25%,
            #c084fc 50%,
            #60a5fa 75%,
            #4ade80 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: text-shimmer 3.5s linear infinite;
        }

  
        .btn-glow {
          position: relative;
          z-index: 1;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-glow::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 14px;
          background: linear-gradient(135deg, #4ade80, #60a5fa, #c084fc, #4ade80);
          background-size: 300% 300%;
          animation: border-spin 4s linear infinite;
          z-index: -1;
        }
        .btn-glow::after {
          content: '';
          position: absolute;
          inset: 1px;
          border-radius: 12px;
          background: #0a0a14;
          z-index: -1;
        }
        @keyframes border-spin {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .btn-primary {
          background: linear-gradient(135deg, #4ade80cc, #60a5facc, #c084fccc);
          backdrop-filter: blur(4px);
        }
        .btn-primary::before {
          filter: blur(6px);
        }
        .btn-primary::after {
          display: none;
        }

       
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up-1 { animation: fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both; }
        .fade-up-2 { animation: fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both; }
        .fade-up-3 { animation: fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.46s both; }
        .fade-up-4 { animation: fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.62s both; }

      
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .orbit-ring {
          animation: orbit 18s linear infinite;
          transform-origin: center;
        }
        .orbit-ring-rev {
          animation: orbit 24s linear infinite reverse;
          transform-origin: center;
        }

       
        @keyframes float-bob {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        .float-bob { animation: float-bob 4s ease-in-out infinite; }


        @keyframes scanline {
          0%   { top: -10%; }
          100% { top: 110%; }
        }
        .scanline {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(96,165,250,0.15), transparent);
          animation: scanline 6s linear infinite;
          pointer-events: none;
          z-index: 5;
        }

       
        .stat-sep {
          width: 1px;
          height: 28px;
          background: rgba(255,255,255,0.12);
        }
      `}</style>

      <section className="grain hero-root relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-[#06060f] px-4 py-6">

      
        <div className="scanline" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="mesh-blob absolute w-[700px] h-[700px] rounded-full bg-blue-600/20 blur-[120px] top-[-15%] left-[-15%]" />
          <div className="mesh-blob-2 absolute w-[600px] h-[600px] rounded-full bg-purple-600/25 blur-[120px] bottom-[-10%] right-[-10%]" />
          <div className="mesh-blob-3 absolute w-[500px] h-[500px] rounded-full bg-emerald-500/15 blur-[100px] top-[30%] left-[40%]" />
        </div>

       
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />

       
        <div className="absolute pointer-events-none hidden md:block" style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}>
          <svg width="700" height="700" viewBox="0 0 700 700" fill="none" className="opacity-[0.06]">
            <circle cx="350" cy="350" r="280" stroke="white" strokeWidth="1" strokeDasharray="6 14" className="orbit-ring" />
            <circle cx="350" cy="350" r="200" stroke="white" strokeWidth="1" strokeDasharray="4 10" className="orbit-ring-rev" />
          </svg>
        </div>

        
        <div className="fade-up-1 float-bob inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs text-white/70 mb-8 font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
          Next Generation AI Platform — Now Available
        </div>

       <h1 className="fade-up-2 relative z-10 tracking-tight leading-snug text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white">

          <span className="text-white">The Future of </span>

          <span className="shimmer-text">AI Interaction</span>
        </h1>

       
        <p className="fade-up-3 mt-6 max-w-xl mx-auto text-white/50 leading-relaxed relative z-10"
           style={{ fontSize: 'clamp(0.95rem, 2vw, 1.125rem)', fontWeight: 300 }}>
          Experience next-level AI that helps you write, code, and create faster.
          Unlock your creativity and productivity with intelligent solutions built for the modern era.
        </p>

        {/* ── CTA Buttons ── */}
        <div className="fade-up-4 mt-10 flex flex-wrap justify-center gap-4 relative z-10">
         <a
    href="https://chatgpt.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button
      className="btn-glow btn-primary px-8 py-3.5 rounded-[13px] text-white font-semibold text-sm tracking-wide hover:scale-[1.04] hover:brightness-110 transition-all duration-300"
    >
      Get Started →
    </button>
  </a>
         <a
    href="https://openai.com/about/"
    target="_blank"
    rel="noopener noreferrer"
  >
          <button
            className="btn-glow px-8 py-3.5 rounded-[13px] text-white/80 font-medium text-sm tracking-wide hover:scale-[1.04] hover:text-white transition-all duration-300 backdrop-blur-sm"
          >
            Learn More
          </button>
          </a>
        </div>

     

        
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#06060f] to-transparent pointer-events-none" />
      </section>
    </>
  );
}