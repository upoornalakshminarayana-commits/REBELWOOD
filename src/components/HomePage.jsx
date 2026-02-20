import { useState, useEffect } from 'react';
import { FiPlay, FiStar, FiClock } from 'react-icons/fi';
import MovieCard from './MovieCard';
import { movies, getMoviesByGenre } from '../data/movies';

function FeaturedBanner({ movie, onPlay }) {
    if (!movie) return null;
    return (
        <div className="featured-banner">
            <div className="featured-banner-bg" style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                    src={movie.poster}
                    alt=""
                    style={{
                        position: 'absolute', inset: 0, width: '100%', height: '100%',
                        objectFit: 'cover', filter: 'blur(40px) brightness(0.4)',
                        transform: 'scale(1.2)'
                    }}
                />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: `radial-gradient(ellipse at 70% 50%, transparent 0%, var(--bg-primary) 85%)`
                }} />
            </div>
            <div className="featured-banner-content">
                <div className="featured-label">🌟 Featured Today</div>
                <h2 className="featured-title">{movie.title}</h2>
                <div className="featured-meta">
                    <span className="featured-rating"><FiStar fill="#facc15" size={16} />{movie.rating}</span>
                    <span className="featured-year">{movie.year}</span>
                    <span className="featured-dur"><FiClock size={12} /> {movie.duration}</span>
                    <div className="featured-genres">
                        {movie.genre.map((g) => <span key={g} className="featured-genre-tag">{g}</span>)}
                    </div>
                </div>
                <p className="featured-desc">{movie.description}</p>
                <div className="featured-actions">
                    <button className="btn-primary" onClick={() => onPlay(movie)}>
                        <FiPlay fill="#fff" /> Watch Now
                    </button>
                    <button className="btn-secondary">+ Watchlist</button>
                </div>
            </div>
        </div>
    );
}

function ContinueWatching({ watchedMovies, onPlay }) {
    if (!watchedMovies || watchedMovies.length === 0) return null;
    return (
        <div className="section">
            <div className="section-header">
                <h2 className="section-title">
                    <span>▶ Continue Watching</span>
                </h2>
            </div>
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 40px 16px', scrollbarWidth: 'thin' }}>
                {watchedMovies.map((item) => {
                    const m = movies.find(movie => movie.id === item.id) || item;
                    const saved = parseFloat(localStorage.getItem(`rw_progress_${m.id}`) || 0);
                    const pct = m._duration ? Math.round((saved / m._duration) * 100) : 30;
                    return (
                        <div className="continue-card" key={m.id} onClick={() => onPlay(m)}>
                            <div className="continue-thumb"
                                style={{ background: 'var(--bg-secondary)', overflow: 'hidden' }}>
                                <img
                                    src={m.poster}
                                    alt={m.title}
                                    style={{
                                        width: '100%', height: '100%', objectFit: 'cover',
                                        objectPosition: 'top center'
                                    }}
                                    className="continue-img"
                                />
                                <div className="continue-progress">
                                    <div className="continue-progress-fill" style={{ width: `${pct}%` }} />
                                </div>
                            </div>
                            <div className="continue-info">
                                <div className="continue-title">{m.title}</div>
                                <div className="continue-pct">{pct}% watched • {m.year}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function HomePage({ onPlay, watchedMovies }) {
    const featured = movies.find((m) => m.id === 18); // Baahubali 2
    const allGenres = ['Action', 'Romance', 'Epic', 'Thriller', 'Sci-Fi'];
    const [randomFeatured, setRandomFeatured] = useState(featured);

    useEffect(() => {
        const featuredPool = movies.filter((m) => m.isFeatured);
        let idx = 0;
        const interval = setInterval(() => {
            idx = (idx + 1) % featuredPool.length;
            setRandomFeatured(featuredPool[idx]);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    const rows = [
        { title: 'Most Popular', icon: '🔥', movies: [...movies].sort((a, b) => b.popularity - a.popularity).slice(0, 12) },
        { title: 'Epic & Fantasy Blockbusters', icon: '⚔️', movies: getMoviesByGenre('Epic') },
        { title: 'Action Thrillers', icon: '💥', movies: getMoviesByGenre('Action').slice(0, 10) },
        { title: 'Romantic Hits', icon: '❤️', movies: getMoviesByGenre('Romance') },
        { title: 'Top Rated', icon: '⭐', movies: [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10) },
        { title: 'Recent Releases', icon: '🆕', movies: [...movies].sort((a, b) => b.year - a.year).slice(0, 8) },
        { title: 'Classic Era (2002–2013)', icon: '🎞️', movies: movies.filter((m) => m.year <= 2013) },
        { title: 'Complete Collection', icon: '🎬', movies: [...movies] },
    ];

    return (
        <div>
            <FeaturedBanner movie={randomFeatured} onPlay={onPlay} />
            <ContinueWatching watchedMovies={watchedMovies} onPlay={onPlay} />
            {rows.map((row) => (
                row.movies.length > 0 && (
                    <div className="section" key={row.title}>
                        <div className="section-header">
                            <h2 className="section-title">
                                <span style={{ fontSize: '1.2rem' }}>{row.icon}</span>
                                <span>{row.title}</span>
                            </h2>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <div style={{
                                display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 40px 24px',
                                scrollbarWidth: 'thin', scrollbarColor: 'var(--accent-orange) transparent'
                            }}>
                                {row.movies.map((m) => (
                                    <MovieCard key={m.id} movie={m} onPlay={onPlay} />
                                ))}
                            </div>
                        </div>
                    </div>
                )
            ))}
        </div>
    );
}
