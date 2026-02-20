import { useEffect, useRef } from 'react';
import { FiPlay } from 'react-icons/fi';

export default function HeroSection({ featuredMovie, onPlay }) {
    const particlesRef = useRef(null);

    useEffect(() => {
        const container = particlesRef.current;
        if (!container) return;
        for (let i = 0; i < 55; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = `${Math.random() * 100}%`;
            p.style.animationDelay = `${Math.random() * 14}s`;
            p.style.animationDuration = `${9 + Math.random() * 14}s`;
            p.style.width = p.style.height = `${1 + Math.random() * 2.5}px`;
            container.appendChild(p);
        }
        return () => { if (container) container.innerHTML = ''; };
    }, []);

    return (
        <section
            id="home"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                overflow: 'hidden',
                /* NO background — the global fixed video in App.jsx shows through */
            }}
        >
            {/* Floating particles layer */}
            <div
                className="hero-particles"
                ref={particlesRef}
                style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}
            />

            {/* Extra hero-specific colour wash so content pops over video */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
                background: `
          radial-gradient(ellipse 70% 60% at 50% 45%,
            rgba(124,58,237,0.08) 0%,
            transparent 70%
          )`,
            }} />

            {/* ── Hero Content ── */}
            <div className="hero-content" style={{ position: 'relative', zIndex: 2, maxWidth: 920, padding: '0 24px' }}>

                <div className="hero-badge">
                    <span>⚡</span>
                    <span>The Official Prabhas Cinematic Universe</span>
                </div>

                <h1 className="hero-title">
                    Welcome to the<br />
                    <span style={{
                        display: 'inline-block',
                        background: 'linear-gradient(135deg, #ff6b35 0%, #f5a623 45%, #ffffff 80%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 0 60px rgba(255,107,53,0.55))',
                    }}>
                        Rebelwood World
                    </span>
                </h1>

                <p className="hero-subtitle" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.9)' }}>
                    Stream the complete Prabhas cinematic universe in one place —<br />
                    from{' '}
                    <strong style={{ color: 'var(--accent-gold)' }}>Eeswar (2002)</strong>
                    {' '}to{' '}
                    <strong style={{ color: 'var(--accent-gold)' }}>The Raja Saab (2026)</strong>.
                </p>

                <div className="hero-cta">
                    <button
                        className="btn-primary"
                        onClick={() => featuredMovie && onPlay(featuredMovie)}
                        style={{ fontSize: '1.05rem', padding: '15px 40px' }}
                    >
                        <FiPlay fill="#fff" size={18} /> Start Watching
                    </button>
                    <button
                        className="btn-secondary"
                        onClick={() => {
                            const el = document.querySelector('.section');
                            el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        style={{ fontSize: '1.05rem', padding: '15px 40px' }}
                    >
                        🎬 Explore All 24 Films
                    </button>
                </div>

                <div className="hero-stats" style={{ marginTop: 72 }}>
                    {[
                        { num: '24', label: 'Movies' },
                        { num: '₹7133Cr+', label: 'Box Office' },
                        { num: '22+ yrs', label: 'Career' },
                        { num: '4K HD', label: 'Streaming' },
                    ].map((s) => (
                        <div className="stat-item" key={s.label}>
                            <div
                                className="stat-number"
                                style={{ textShadow: '0 0 24px rgba(245,166,35,0.55)' }}
                            >
                                {s.num}
                            </div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="hero-scroll">
                <div className="scroll-arrow" />
            </div>
        </section>
    );
}
