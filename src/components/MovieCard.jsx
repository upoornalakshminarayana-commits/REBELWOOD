import { useState } from 'react';
import { FiPlay, FiStar } from 'react-icons/fi';

const GENRE_GLOW = {
    Action: '#ff6b35', Romance: '#e94560', Drama: '#7c3aed',
    Thriller: '#1a237e', Fantasy: '#06b6d4', Comedy: '#f5a623',
    Epic: '#c0392b', 'Sci-Fi': '#3498db', Mythology: '#8e44ad',
    Adventure: '#27ae60', Crime: '#2c3e50',
};

export default function MovieCard({ movie, onPlay }) {
    const [imgSrc, setImgSrc] = useState(movie.poster);
    const [triedFallback, setTriedFallback] = useState(false);
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);
    const glowColor = GENRE_GLOW[movie.genre[0]] || '#ff6b35';

    const handleError = () => {
        if (!triedFallback && movie.posterFallback) {
            // Try the fallback URL second
            setImgSrc(movie.posterFallback);
            setTriedFallback(true);
            setImgLoaded(false);
        } else {
            // Give up — show styled card
            setImgError(true);
        }
    };

    return (
        <div
            className="movie-card"
            onClick={() => onPlay(movie)}
            style={{ '--glow-color': glowColor }}
        >
            <div className="movie-card-inner">
                {/* Poster */}
                {!imgError ? (
                    <>
                        {!imgLoaded && (
                            <div className="movie-poster-placeholder"
                                style={{ background: `linear-gradient(160deg, ${glowColor}22 0%, #0f1220 100%)` }}>
                                <div style={{ fontSize: '2.5rem', opacity: 0.3 }}>🎬</div>
                                <div style={{
                                    width: 28, height: 28, borderRadius: '50%',
                                    border: '2px solid rgba(255,255,255,0.1)',
                                    borderTop: `2px solid ${glowColor}`,
                                    animation: 'spin 0.8s linear infinite'
                                }} />
                                <div className="poster-title" style={{ fontSize: '0.78rem', opacity: 0.5 }}>{movie.title}</div>
                            </div>
                        )}
                        <img
                            src={imgSrc}
                            alt={`${movie.title} poster`}
                            className="movie-poster"
                            width="300"
                            height="450"
                            decoding="async"
                            loading="eager"
                            style={{ display: imgLoaded ? 'block' : 'none' }}
                            onLoad={() => setImgLoaded(true)}
                            onError={handleError}
                        />
                    </>
                ) : (
                    <div
                        className="movie-poster-placeholder"
                        style={{
                            background: `linear-gradient(160deg, ${glowColor}25 0%, #0f1220 100%)`,
                            border: `1px solid ${glowColor}30`
                        }}
                    >
                        <div style={{ fontSize: '2.8rem', marginBottom: 8 }}>🎬</div>
                        <div className="poster-year">{movie.year}</div>
                        <div className="poster-title">{movie.title}</div>
                        <div style={{ fontSize: '0.65rem', color: glowColor, marginTop: 8, opacity: 0.7 }}>
                            {movie.genre[0]}
                        </div>
                    </div>
                )}

                {/* Featured badge */}
                {movie.isFeatured && <span className="badge-featured">Featured</span>}

                {/* Hover overlay */}
                <div className="movie-card-overlay">
                    <div className="card-title">{movie.title}</div>
                    <div className="card-meta">
                        <span className="card-year">{movie.year}</span>
                        <span className="card-rating">
                            <FiStar size={10} fill="#facc15" style={{ marginRight: 2 }} />
                            {movie.rating}
                        </span>
                        <span className="card-genre">{movie.genre[0]}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button
                            className="card-play-btn"
                            onClick={(e) => { e.stopPropagation(); onPlay(movie); }}
                            title={`Watch ${movie.title}`}
                        >
                            <FiPlay fill="#fff" size={14} />
                        </button>
                        <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.6)' }}>
                            {movie.ottPlatforms?.[0]?.name || 'Stream'}
                        </span>
                    </div>
                </div>

                {/* Glow border on hover */}
                <div className="card-glow" style={{
                    background: `linear-gradient(var(--bg-card), var(--bg-card)) padding-box,
                       linear-gradient(135deg, ${glowColor}, #e94560) border-box`
                }} />
            </div>
        </div>
    );
}
