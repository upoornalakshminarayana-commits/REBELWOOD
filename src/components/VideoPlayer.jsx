import { useState, useEffect, useRef } from 'react';
import { FiX, FiStar, FiClock, FiCalendar, FiPlay, FiExternalLink, FiFilm, FiUsers } from 'react-icons/fi';
import { movies } from '../data/movies';

const OTT_ICONS = {
    Netflix: '🎬',
    'Amazon Prime': '📺',
    JioCinema: '🎭',
    'Aha Video': '🎞️',
    Hotstar: '⭐',
    YouTube: '▶',
};

export default function VideoPlayer({ movie, onClose, onWatched }) {
    const [trailerError, setTrailerError] = useState(false);
    const [trailerLoaded, setTrailerLoaded] = useState(false);
    const [activeTab, setActiveTab] = useState('trailer');
    const iframeRef = useRef(null);

    // Related movies
    const related = movies
        .filter((m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g)))
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 6);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        // Mark as watched after trailer loads
        const timer = setTimeout(() => onWatched?.(movie), 3000);
        return () => {
            document.body.style.overflow = '';
            clearTimeout(timer);
        };
    }, [movie, onWatched]);

    const hasTrailerKey = !!movie.trailerKey;
    const trailerUrl = hasTrailerKey
        ? `https://www.youtube.com/embed/${movie.trailerKey}?autoplay=1&rel=0&modestbranding=1&showinfo=0&color=white`
        : null;
    const youtubeSearchUrl = movie.trailerSearch
        ? `https://www.youtube.com/results?search_query=${encodeURIComponent(movie.trailerSearch)}`
        : `https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + ' ' + movie.year + ' official trailer')}`;
    const youtubeWatchUrl = hasTrailerKey
        ? `https://www.youtube.com/watch?v=${movie.trailerKey}`
        : youtubeSearchUrl;

    return (
        <div className="player-overlay" style={{ overflowY: 'auto', display: 'block' }}>
            {/* Header */}
            <div style={{
                position: 'sticky', top: 0, zIndex: 100,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 28px',
                background: 'rgba(5,8,16,0.97)',
                backdropFilter: 'blur(16px)',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button style={{
                        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '50%', width: 38, height: 38, color: '#fff', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', transition: 'all 0.2s'
                    }} onClick={onClose} onMouseEnter={e => e.currentTarget.style.background = 'rgba(233,69,96,0.3)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}>
                        <FiX />
                    </button>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '1.1rem', fontFamily: 'Cinzel, serif' }}>{movie.title}</div>
                        <div style={{ display: 'flex', gap: '12px', color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '2px' }}>
                            <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: 4 }}>
                                <FiStar size={11} fill="#facc15" /> {movie.rating}
                            </span>
                            <span>{movie.year}</span>
                            <span>{movie.duration}</span>
                            <span>{movie.language}</span>
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {movie.ottPlatforms?.slice(0, 2).map((p) => (
                        <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                            style={{
                                padding: '8px 16px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600,
                                background: p.color + '22', border: `1px solid ${p.color}55`, color: p.color,
                                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = p.color + '33'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = p.color + '22'; }}
                        >
                            {OTT_ICONS[p.name] || '🎬'} Watch on {p.name}
                        </a>
                    ))}
                </div>
            </div>

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 28px 60px' }}>
                {/* Tab Bar */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '28px', borderBottom: '1px solid var(--border)', paddingBottom: '0' }}>
                    {['trailer', 'details', 'watch'].map((tab) => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '10px 24px', background: 'none', border: 'none',
                                color: activeTab === tab ? 'var(--accent-gold)' : 'var(--text-muted)',
                                fontFamily: 'Outfit, sans-serif', fontSize: '0.9rem', fontWeight: 600,
                                cursor: 'pointer', borderBottom: `2px solid ${activeTab === tab ? 'var(--accent-gold)' : 'transparent'}`,
                                marginBottom: '-1px', transition: 'all 0.2s', textTransform: 'capitalize'
                            }}>
                            {tab === 'trailer' ? '🎬 Official Trailer' : tab === 'details' ? '📋 Movie Details' : '📺 Watch Full Movie'}
                        </button>
                    ))}
                </div>

                {/* TRAILER TAB */}
                {activeTab === 'trailer' && (
                    <div>
                        <div style={{
                            position: 'relative', width: '100%', aspectRatio: '16/9',
                            background: '#000', borderRadius: '16px', overflow: 'hidden',
                            boxShadow: '0 0 80px rgba(0,0,0,0.8), 0 0 40px rgba(255,107,53,0.1)',
                            border: '1px solid rgba(255,107,53,0.15)',
                        }}>
                            {hasTrailerKey && !trailerError ? (
                                <>
                                    {!trailerLoaded && (
                                        <div style={{
                                            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                                            alignItems: 'center', justifyContent: 'center', gap: 16,
                                            background: 'linear-gradient(135deg, #0b0e1a, #050810)'
                                        }}>
                                            <div style={{ width: 48, height: 48, border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid #ff6b35', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Loading trailer…</div>
                                        </div>
                                    )}
                                    <iframe
                                        ref={iframeRef}
                                        src={trailerUrl}
                                        title={`${movie.title} Official Trailer`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        onLoad={() => setTrailerLoaded(true)}
                                        onError={() => setTrailerError(true)}
                                        style={{ width: '100%', height: '100%', border: 'none', borderRadius: '16px', display: trailerLoaded ? 'block' : 'none' }}
                                    />
                                </>
                            ) : (
                                /* No trailerKey or embed failed — show YouTube search button */
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                    gap: 24, background: 'linear-gradient(135deg, #0d0f1e 0%, #050810 100%)'
                                }}>
                                    <div style={{ fontSize: '4rem' }}>🎬</div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontFamily: 'Cinzel, serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: 8 }}>{movie.title}</div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Watch the official trailer on YouTube</div>
                                    </div>
                                    <a
                                        href={youtubeSearchUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 12,
                                            padding: '16px 36px', borderRadius: 12,
                                            background: 'linear-gradient(135deg, #ff0000, #cc0000)',
                                            color: '#fff', textDecoration: 'none',
                                            fontWeight: 700, fontSize: '1rem',
                                            boxShadow: '0 8px 32px rgba(255,0,0,0.4)',
                                            transition: 'all 0.2s',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    >
                                        <span style={{ fontSize: '1.4rem' }}>▶</span>
                                        Search Trailer on YouTube
                                        <FiExternalLink size={16} />
                                    </a>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', opacity: 0.6 }}>
                                        Opens YouTube search results for {movie.title} ({movie.year})
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Quick info below trailer */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, marginTop: 28 }}>
                            <div>
                                <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.6rem', marginBottom: 8 }}>{movie.title}</h2>
                                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
                                    <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <FiStar fill="#facc15" size={14} /> {movie.rating} / 10
                                    </span>
                                    <span style={{ color: 'var(--text-secondary)' }}>{movie.year}</span>
                                    <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}><FiClock size={12} /> {movie.duration}</span>
                                </div>
                                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                                    {movie.genre.map((g) => (
                                        <span key={g} style={{ padding: '4px 14px', borderRadius: 999, fontSize: '0.78rem', background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.2)', color: 'var(--accent-orange)' }}>{g}</span>
                                    ))}
                                </div>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>{movie.description}</p>
                            </div>
                            <div style={{ minWidth: 200 }}>
                                <div style={{ marginBottom: 12, color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: 1, textTransform: 'uppercase' }}>Watch Full Movie On</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {movie.ottPlatforms?.map((p) => (
                                        <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
                                                background: p.color + '18', border: `1px solid ${p.color}44`,
                                                borderRadius: '10px', textDecoration: 'none', color: '#fff',
                                                fontSize: '0.88rem', fontWeight: 600, transition: 'all 0.2s',
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = p.color + '30'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = p.color + '18'; e.currentTarget.style.transform = 'none'; }}>
                                            <span style={{ fontSize: '1.2rem' }}>{OTT_ICONS[p.name] || '🎬'}</span>
                                            <span>{p.name}</span>
                                            <FiExternalLink size={13} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* DETAILS TAB */}
                {activeTab === 'details' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 40 }}>
                        {/* Poster */}
                        <div>
                            <img
                                src={movie.poster}
                                alt={movie.title}
                                style={{ width: '100%', borderRadius: 14, border: '1px solid var(--border-accent)', boxShadow: '0 8px 48px rgba(0,0,0,0.6)' }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            <div style={{ display: 'none', width: '100%', aspectRatio: '2/3', background: `linear-gradient(135deg, hsl(${movie.id * 27}, 50%, 10%), var(--bg-secondary))`, borderRadius: 14, border: '1px solid var(--border-accent)', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
                                <div style={{ fontSize: '4rem' }}>🎬</div>
                                <div style={{ fontFamily: 'Cinzel, serif', fontWeight: 700, textAlign: 'center', padding: '0 12px' }}>{movie.title}</div>
                                <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem' }}>{movie.year}</div>
                            </div>
                            <a
                                href={youtubeWatchUrl}
                                target="_blank" rel="noopener noreferrer"
                                className="btn-primary"
                                style={{ width: '100%', marginTop: 16, justifyContent: 'center', textDecoration: 'none' }}>
                                <FiPlay fill="#fff" /> {hasTrailerKey ? 'Watch Trailer on YouTube' : 'Search Trailer on YouTube'}
                            </a>
                        </div>

                        {/* Info */}
                        <div>
                            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.2rem', marginBottom: 8 }}>{movie.title}</h1>
                            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 20, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: 4 }}><FiStar fill="#facc15" /> {movie.rating}/10</span>
                                <span><FiCalendar size={12} /> {movie.year}</span>
                                <span><FiClock size={12} /> {movie.duration}</span>
                                <span>🌐 {movie.language}</span>
                            </div>

                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
                                {movie.genre.map((g) => (
                                    <span key={g} style={{ padding: '5px 14px', borderRadius: 999, fontSize: '0.8rem', background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.25)', color: 'var(--accent-orange)' }}>{g}</span>
                                ))}
                            </div>

                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: 28, fontSize: '0.98rem' }}>{movie.description}</p>

                            {/* Crew */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
                                <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: 10, border: '1px solid var(--border)' }}>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Director</div>
                                    <div style={{ fontWeight: 600 }}>{movie.director}</div>
                                </div>
                                <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: 10, border: '1px solid var(--border)' }}>
                                    <div style={{ color: 'var(--text-muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6, fontSize: '0.72rem' }}>Languages</div>
                                    <div style={{ fontWeight: 600 }}>{movie.language}</div>
                                </div>
                            </div>

                            {/* Cast */}
                            <div style={{ marginBottom: 28 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: 1, textTransform: 'uppercase' }}>
                                    <FiUsers size={12} /> Cast
                                </div>
                                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                    {movie.cast.map((c) => (
                                        <span key={c} style={{ padding: '6px 14px', borderRadius: 8, background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: '0.85rem' }}>{c}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Rating visualization */}
                            <div style={{ padding: '20px', background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Audience Rating</span>
                                    <span style={{ color: '#facc15', fontWeight: 700 }}>{movie.rating}/10</span>
                                </div>
                                <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3 }}>
                                    <div style={{ height: '100%', width: `${(movie.rating / 10) * 100}%`, background: 'linear-gradient(to right, #ff6b35, #facc15)', borderRadius: 3, transition: 'width 1s ease' }} />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                    <span>0</span><span>5</span><span>10</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* WATCH FULL MOVIE TAB */}
                {activeTab === 'watch' && (
                    <div>
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>📺</div>
                            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', marginBottom: 12 }}>Watch <span style={{ color: 'var(--accent-gold)' }}>{movie.title}</span></h2>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
                                {movie.title} is available on these official OTT platforms. Click to open and watch the full movie in HD.
                            </p>
                        </div>

                        {/* OTT Platform Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 48px' }}>
                            {movie.ottPlatforms?.map((p) => (
                                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                                    style={{
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                        gap: 16, padding: '36px 24px', borderRadius: 16, textDecoration: 'none',
                                        background: `linear-gradient(135deg, ${p.color}15, ${p.color}08)`,
                                        border: `2px solid ${p.color}44`,
                                        transition: 'all 0.3s', position: 'relative', overflow: 'hidden'
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = p.color + '88'; e.currentTarget.style.boxShadow = `0 12px 40px ${p.color}30`; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = p.color + '44'; e.currentTarget.style.boxShadow = 'none'; }}>
                                    <div style={{ fontSize: '3rem' }}>{OTT_ICONS[p.name] || '🎬'}</div>
                                    <div style={{ fontFamily: 'Cinzel, serif', fontSize: '1.3rem', fontWeight: 700, color: '#fff' }}>{p.name}</div>
                                    <div style={{ fontSize: '0.82rem', color: p.color, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <FiExternalLink size={13} /> Click to Watch Full Movie
                                    </div>
                                </a>
                            ))}

                            {/* YouTube trailer / search */}
                            <a href={youtubeWatchUrl}
                                target="_blank" rel="noopener noreferrer"
                                style={{
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                    gap: 16, padding: '36px 24px', borderRadius: 16, textDecoration: 'none',
                                    background: 'rgba(255,0,0,0.08)', border: '2px solid rgba(255,0,0,0.2)',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(255,0,0,0.5)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,0,0,0.2)'; }}>
                                <div style={{ fontSize: '3rem' }}>▶</div>
                                <div style={{ fontFamily: 'Cinzel, serif', fontSize: '1.3rem', fontWeight: 700, color: '#fff' }}>YouTube</div>
                                <div style={{ fontSize: '0.82rem', color: '#FF0000', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <FiExternalLink size={13} /> {hasTrailerKey ? 'Watch Official Trailer' : 'Find Trailer on YouTube'}
                                </div>
                            </a>
                        </div>

                        {/* Disclaimer */}
                        <div style={{ background: 'rgba(245,166,35,0.05)', border: '1px solid rgba(245,166,35,0.15)', borderRadius: 12, padding: '20px 24px', textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
                            <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                                ⚠️ <strong>Note:</strong> Full movie streaming rights belong to licensed OTT platforms. Rebelwood World is a fan platform — click any platform above to watch the complete film officially and legally.
                            </div>
                        </div>
                    </div>
                )}

                {/* Related Movies */}
                {related.length > 0 && (
                    <div style={{ marginTop: 56, borderTop: '1px solid var(--border)', paddingTop: 40 }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                            <FiFilm /> More Movies You May Like
                        </h3>
                        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
                            {related.map((m) => (
                                <div key={m.id} style={{ flex: '0 0 160px', cursor: 'pointer' }}
                                    onClick={() => { onClose(); setTimeout(() => document.dispatchEvent(new CustomEvent('playMovie', { detail: m })), 100); }}>
                                    <div style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border)' }}>
                                        <img src={m.poster} alt={m.title} style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
                                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                                        <div style={{ display: 'none', width: '100%', height: 220, background: `linear-gradient(135deg, hsl(${m.id * 27}, 50%, 8%), var(--bg-secondary))`, alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', flexDirection: 'column', gap: 8 }}>
                                            🎬
                                        </div>
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', opacity: 0, transition: 'opacity 0.3s' }}
                                            onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                            onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                                            <div style={{ position: 'absolute', bottom: 10, left: 10, right: 10 }}>
                                                <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{m.title}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: 8 }}>
                                        <div style={{ fontSize: '0.82rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.title}</div>
                                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{m.year}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
