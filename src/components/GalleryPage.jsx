import { useState } from 'react';
import { FiX, FiPlay } from 'react-icons/fi';
import { movies } from '../data/movies';

const GALLERY_ITEMS = movies.map((m) => ({
    id: `${m.id}-1`,
    movie: m.title,
    year: m.year,
    type: 'poster',
    color: `hsl(${m.id * 27}, 60%, 20%)`,
    icon: '🎬'
}));

export default function GalleryPage({ onPlay }) {
    const [lightbox, setLightbox] = useState(null);

    const related = lightbox ? movies.find((m) => m.title === lightbox.movie) : null;

    return (
        <div className="gallery-page" style={{ paddingTop: '100px' }}>
            <h1 className="gallery-title">🎞️ Poster Gallery</h1>
            <p className="gallery-subtitle">High-quality official posters from the Prabhas universe</p>

            <div className="gallery-grid" style={{ marginTop: '40px' }}>
                {GALLERY_ITEMS.map((item) => {
                    const movieData = movies.find(m => m.title === item.movie);
                    return (
                        <div
                            key={item.id}
                            className={`gallery-item ${item.type}`}
                            onClick={() => setLightbox(item)}
                            style={{
                                background: item.color,
                                aspectRatio: '2/3'
                            }}
                        >
                            {movieData ? (
                                <img
                                    src={movieData.poster}
                                    alt={item.movie}
                                    className="gallery-item-img"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="gallery-item-placeholder">
                                    <div style={{ fontSize: '3rem' }}>{item.icon}</div>
                                    <div style={{ fontSize: '0.82rem', fontWeight: 600, textAlign: 'center', padding: '0 12px' }}>{item.movie}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.year}</div>
                                </div>
                            )}
                            <div className="gallery-item-overlay">
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.movie}</div>
                                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.78rem' }}>{item.year}</div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div
                    style={{
                        position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(0,0,0,0.95)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        animation: 'fadeIn 0.2s ease'
                    }}
                    onClick={() => setLightbox(null)}
                >
                    <div
                        style={{
                            background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
                            maxWidth: 500, width: '90%', overflow: 'hidden'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{
                            aspectRatio: '2/3',
                            background: lightbox.color,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem',
                            overflow: 'hidden',
                            maxHeight: '80vh'
                        }}>
                            {related && (
                                <img
                                    src={related.poster}
                                    alt={lightbox.movie}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            )}
                        </div>
                        <div style={{ padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <div>
                                    <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.4rem', fontWeight: 700 }}>{lightbox.movie}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{lightbox.year}</p>
                                </div>
                                <button
                                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.2rem' }}
                                    onClick={() => setLightbox(null)}
                                >
                                    <FiX />
                                </button>
                            </div>
                            {related && (
                                <button className="btn-primary" onClick={() => { onPlay(related); setLightbox(null); }} style={{ marginTop: '8px', width: '100%', justifyContent: 'center' }}>
                                    <FiPlay fill="#fff" /> Watch {lightbox.movie}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
