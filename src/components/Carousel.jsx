import { useRef, useState, useEffect, useCallback } from "react";

const items = [
  {
    text: "Write blogs",
    emoji: "✍️",
    desc: "Generate engaging AI-written blogs in seconds.",
    img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80",
    accent: "#4ade80",
  },
  {
    text: "Generate code",
    emoji: "💻",
    desc: "AI-assisted coding to speed up your development.",
    img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=600&q=80",
    accent: "#60a5fa",
  },
  {
    text: "Solve doubts",
    emoji: "🧠",
    desc: "Ask anything and get instant AI answers.",
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    accent: "#c084fc",
  },
  {
    text: "Create content",
    emoji: "🚀",
    desc: "AI helps you make videos, presentations, and graphics.",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    accent: "#f472b6",
  },
  {
    text: "Boost productivity",
    emoji: "⚡",
    desc: "Automate repetitive tasks and save hours.",
    img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=600&q=80",
    accent: "#fb923c",
  },
];

export default function Carousel() {
  const trackRef = useRef(null);
  const animFrameRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startPos: 0 });
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const SPEED = 0.6; 
  const CARD_W = 300; 

  const looped = [...items, ...items, ...items];

  const getTrackWidth = () => items.length * CARD_W;

  const tick = useCallback(() => {
    if (!trackRef.current) return;
    if (!pausedRef.current) {
      posRef.current += SPEED;
      const total = getTrackWidth();
      if (posRef.current >= total) posRef.current -= total;
      trackRef.current.style.transform = `translateX(${-posRef.current}px)`;
    }
    animFrameRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [tick]);

  const onMouseDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, startPos: posRef.current };
    pausedRef.current = true;
  };
  const onMouseMove = (e) => {
    if (!dragRef.current.active) return;
    const delta = dragRef.current.startX - e.clientX;
    let next = dragRef.current.startPos + delta;
    const total = getTrackWidth();
    next = ((next % total) + total) % total;
    posRef.current = next;
    if (trackRef.current) trackRef.current.style.transform = `translateX(${-next}px)`;
  };
  const onMouseUp = () => {
    dragRef.current.active = false;
    pausedRef.current = false;
  };

  const onTouchStart = (e) => {
    dragRef.current = { active: true, startX: e.touches[0].clientX, startPos: posRef.current };
    pausedRef.current = true;
  };
  const onTouchMove = (e) => {
    if (!dragRef.current.active) return;
    const delta = dragRef.current.startX - e.touches[0].clientX;
    let next = dragRef.current.startPos + delta;
    const total = getTrackWidth();
    next = ((next % total) + total) % total;
    posRef.current = next;
    if (trackRef.current) trackRef.current.style.transform = `translateX(${-next}px)`;
  };
  const onTouchEnd = () => {
    dragRef.current.active = false;
    pausedRef.current = false;
  };

  return (
    <>
      <style>{`
       
        .carousel-root { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .carousel-card { width: 276px; flex-shrink: 0; margin-right: 24px; border-radius: 20px; overflow: hidden; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); backdrop-filter: blur(16px); transition: transform 0.4s ease, box-shadow 0.4s ease; cursor: grab; position: relative; }
        .carousel-card:active { cursor: grabbing; }
        .carousel-card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 20px 40px rgba(0,0,0,0.35); }
        .card-img-wrap { position: relative; height: 170px; overflow: hidden; }
        .card-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
        .carousel-card:hover .card-img-wrap img { transform: scale(1.05); }
        .card-img-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(6,6,15,0.85) 100%); }
        .card-emoji { position: absolute; bottom: 12px; left: 16px; font-size: 1.5rem; }
        .card-body { padding: 12px 16px 16px; }
        .card-title { font-weight: 600; color: #fff; font-size: 1rem; }
        .card-desc { margin-top: 4px; font-size: 0.82rem; color: rgba(255,255,255,0.45); line-height: 1.4; font-weight: 300; }
        .card-tag { display: inline-flex; align-items: center; gap: 5px; margin-top: 8px; padding: 3px 10px; border-radius: 999px; font-size: 0.7rem; font-weight: 500; text-transform: uppercase; border: 1px solid; opacity: 0.85; }
        .fade-left { position: absolute; left: 0; top: 0; bottom: 0; width: 80px; background: linear-gradient(to right, #06060f, transparent); pointer-events: none; z-index: 10; }
        .fade-right { position: absolute; right: 0; top: 0; bottom: 0; width: 80px; background: linear-gradient(to left, #06060f, transparent); pointer-events: none; z-index: 10; }
        .section-eyebrow { font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.35); font-weight: 500; margin-bottom: 6px; }
        .section-title { font-size: clamp(1.6rem, 4vw, 2.4rem); font-weight: 700; color: #fff; line-height: 1.15; }
        .section-title span { background: linear-gradient(90deg, #4ade80, #60a5fa, #c084fc); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
      `}</style>

      <section className="carousel-root relative py-10 overflow-hidden" style={{ background: '#06060f' }}>
        <div className="text-center mb-10 px-4">
          <p className="section-eyebrow">Capabilities</p>
          <h2 className="section-title">
            Explore What <span>AI Can Do</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem', marginTop: 6, fontWeight: 300 }}>
            Drag or swipe to explore · auto-scrolling
          </p>
        </div>

        <div
          className="relative"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="fade-left" />
          <div className="fade-right" />

          <div ref={trackRef} style={{ display: 'flex', willChange: 'transform', padding: '12px 0 24px' }}>
            {looped.map((item, i) => (
              <div
                key={i}
                className="carousel-card"
                onMouseEnter={() => { setHoveredIdx(i); pausedRef.current = true; }}
                onMouseLeave={() => { setHoveredIdx(null); pausedRef.current = false; }}
                style={{
                  borderColor: hoveredIdx === i ? `${item.accent}55` : 'rgba(255,255,255,0.08)',
                  boxShadow: hoveredIdx === i ? `0 0 30px ${item.accent}20` : 'none',
                }}
              >
                <div className="card-img-wrap">
                  <img src={item.img} alt={item.text} draggable="false" />
                  <div className="card-img-overlay" />
                  <span className="card-emoji">{item.emoji}</span>
                </div>

                <div className="card-body">
                  <div className="card-title">{item.text}</div>
                  <div className="card-desc">{item.desc}</div>
                 
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}