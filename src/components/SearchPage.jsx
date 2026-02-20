import { useState, useMemo } from 'react';
import { FiSearch } from 'react-icons/fi';
import MovieCard from './MovieCard';
import { movies, genres, years } from '../data/movies';

export default function SearchPage({ onPlay }) {
    const [query, setQuery] = useState('');
    const [activeGenre, setActiveGenre] = useState('All');
    const [activeYear, setActiveYear] = useState('All');
    const [sortBy, setSortBy] = useState('popularity');

    const results = useMemo(() => {
        let filtered = [...movies];
        if (query) {
            filtered = filtered.filter(
                (m) =>
                    m.title.toLowerCase().includes(query.toLowerCase()) ||
                    m.year.toString().includes(query) ||
                    m.genre.some((g) => g.toLowerCase().includes(query.toLowerCase()))
            );
        }
        if (activeGenre !== 'All') {
            filtered = filtered.filter((m) => m.genre.includes(activeGenre));
        }
        if (activeYear !== 'All') {
            filtered = filtered.filter((m) => m.year === parseInt(activeYear));
        }
        if (sortBy === 'popularity') filtered.sort((a, b) => b.popularity - a.popularity);
        else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        else if (sortBy === 'year_new') filtered.sort((a, b) => b.year - a.year);
        else if (sortBy === 'year_old') filtered.sort((a, b) => a.year - b.year);
        return filtered;
    }, [query, activeGenre, activeYear, sortBy]);

    return (
        <div className="search-section" style={{ paddingTop: '100px' }}>
            <h1 className="search-title">
                🔍 Search Movies
            </h1>

            <div className="search-bar-wrap">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by title, year, or genre..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                />
                <button className="search-icon-btn"><FiSearch /></button>
            </div>

            {/* Genre filters */}
            <div className="filter-row">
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

            {/* Year & Sort */}
            <div className="filter-row" style={{ marginBottom: '24px' }}>
                <select
                    className="filter-chip"
                    value={activeYear}
                    onChange={(e) => setActiveYear(e.target.value)}
                    style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)', maxWidth: 120, border: '1px solid var(--border)' }}
                >
                    <option value="All">All Years</option>
                    {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
                <select
                    className="filter-chip"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)', maxWidth: 160, border: '1px solid var(--border)' }}
                >
                    <option value="popularity">Sort: Popularity</option>
                    <option value="rating">Sort: Rating</option>
                    <option value="year_new">Sort: Newest</option>
                    <option value="year_old">Sort: Oldest</option>
                </select>
            </div>

            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.88rem' }}>
                Showing {results.length} of {movies.length} movies
            </p>

            {results.length > 0 ? (
                <div className="search-results">
                    {results.map((m) => (
                        <MovieCard key={m.id} movie={m} onPlay={onPlay} />
                    ))}
                </div>
            ) : (
                <div className="no-results">
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎬</div>
                    <p>No movies found for "{query}"</p>
                    <button className="btn-secondary" style={{ marginTop: '16px' }} onClick={() => { setQuery(''); setActiveGenre('All'); }}>
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
    );
}
