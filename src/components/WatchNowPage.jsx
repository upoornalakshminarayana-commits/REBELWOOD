import { FiPlay, FiStar, FiClock } from 'react-icons/fi';
import MovieCard from './MovieCard';
import { movies } from '../data/movies';

export default function WatchNowPage({ onPlay }) {
    const featured = movies.filter((m) => m.isFeatured);
    const popular = [...movies].sort((a, b) => b.popularity - a.popularity).slice(0, 6);

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '60px' }}>
            <div style={{ textAlign: 'center', padding: '0 24px 48px' }}>
                <h1 style={{
                    fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px',
                    background: 'linear-gradient(135deg, #fff, #f5a623)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                }}>
                    ▶ Watch Now
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
                    Pick a movie and start watching instantly in HD. All movies play directly in the browser.
                </p>
            </div>

            {/* Quick play */}
            <div style={{ padding: '0 40px', marginBottom: '60px' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: 4, height: 24, background: 'linear-gradient(to bottom, #ff6b35, #e94560)', borderRadius: 2, display: 'inline-block' }} />
                    🚀 Start Watching Instantly
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {popular.map((m) => (
                        <div key={m.id}
                            onClick={() => onPlay(m)}
                            style={{
                                display: 'flex', gap: '16px', padding: '16px', cursor: 'pointer',
                                background: 'var(--bg-card)', border: '1px solid var(--border)',
                                borderRadius: 'var(--radius-md)', transition: 'var(--transition)',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-orange)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}
                        >
                            <div style={{
                                width: 60, height: 90, borderRadius: 8, flexShrink: 0,
                                background: 'var(--bg-secondary)', overflow: 'hidden',
                                border: '1px solid var(--border)'
                            }}>
                                <img
                                    src={m.poster}
                                    alt={m.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.title}</div>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                                    <span style={{ color: '#facc15', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 3 }}><FiStar size={10} fill="#facc15" />{m.rating}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{m.year}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 3 }}><FiClock size={10} />{m.duration}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                    {m.genre.slice(0, 2).map((g) => (
                                        <span key={g} style={{ padding: '2px 8px', borderRadius: 999, fontSize: '0.68rem', background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.2)', color: 'var(--accent-orange)' }}>{g}</span>
                                    ))}
                                </div>
                            </div>
                            <button style={{
                                alignSelf: 'center', width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                                background: 'linear-gradient(135deg, #ff6b35, #e94560)', border: 'none', color: '#fff', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', boxShadow: '0 4px 12px rgba(255,107,53,0.4)'
                            }}>
                                <FiPlay fill="#fff" size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Featured grid */}
            <div style={{ padding: '0 40px' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: 4, height: 24, background: 'linear-gradient(to bottom, #ff6b35, #e94560)', borderRadius: 2, display: 'inline-block' }} />
                    🌟 Pan-India Blockbusters
                </h2>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    {featured.map((m) => <MovieCard key={m.id} movie={m} onPlay={onPlay} />)}
                </div>
            </div>
        </div>
    );
}
