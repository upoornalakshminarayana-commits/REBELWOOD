import { useState } from 'react';
import MovieCard from './MovieCard';
import { movies, genres, years } from '../data/movies';

export default function MoviesPage({ onPlay }) {
    const [activeGenre, setActiveGenre] = useState('All');
    const [activeYear, setActiveYear] = useState('All');
    const [sortBy, setSortBy] = useState('year_new');

    let filtered = [...movies];
    if (activeGenre !== 'All') filtered = filtered.filter((m) => m.genre.includes(activeGenre));
    if (activeYear !== 'All') filtered = filtered.filter((m) => m.year === parseInt(activeYear));
    if (sortBy === 'popularity') filtered.sort((a, b) => b.popularity - a.popularity);
    else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'year_new') filtered.sort((a, b) => b.year - a.year);
    else if (sortBy === 'year_old') filtered.sort((a, b) => a.year - b.year);

    return (
        <div className="movies-page">
            <div className="movies-page-header">
                <h1 className="movies-page-title">🎬 Complete Movies Library</h1>
                <p className="movies-count">{filtered.length} movies available</p>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px', alignItems: 'center' }}>
                    <select
                        className="filter-chip"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                        <option value="year_new">Newest First</option>
                        <option value="year_old">Oldest First</option>
                        <option value="popularity">Most Popular</option>
                        <option value="rating">Highest Rated</option>
                    </select>
                    <select
                        className="filter-chip"
                        value={activeYear}
                        onChange={(e) => setActiveYear(e.target.value)}
                        style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                        <option value="All">All Years</option>
                        {years.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                </div>

                <div className="genre-filter-row">
                    {['All', ...genres].map((g) => (
                        <button
                            key={g}
                            className={`filter-chip ${activeGenre === g ? 'active' : ''}`}
                            onClick={() => setActiveGenre(g)}
                        >
                            {g}
                        </button>
                    ))}
                </div>
            </div>

            <div className="movies-grid">
                {filtered.map((m) => (
                    <MovieCard key={m.id} movie={m} onPlay={onPlay} />
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="no-results">
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎬</div>
                    <p>No movies match your filters.</p>
                    <button className="btn-secondary" style={{ marginTop: '16px' }} onClick={() => { setActiveGenre('All'); setActiveYear('All'); }}>
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
    );
}
