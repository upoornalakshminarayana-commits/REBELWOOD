import { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from './MovieCard';

export default function MovieRow({ title, icon, movies, onPlay }) {
    const rowRef = useRef(null);

    const scroll = (dir) => {
        if (rowRef.current) {
            rowRef.current.scrollBy({ left: dir * 600, behavior: 'smooth' });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="section">
            <div className="section-header">
                <h2 className="section-title">
                    {icon && <span style={{ fontSize: '1.2rem' }}>{icon}</span>}
                    <span>{title}</span>
                </h2>
                <button className="view-all">View All →</button>
            </div>
            <div className="movie-row-wrap">
                <button className="row-scroll-btn left" onClick={() => scroll(-1)}>
                    <FiChevronLeft />
                </button>
                <div className="movie-row" ref={rowRef}>
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} onPlay={onPlay} />
                    ))}
                </div>
                <button className="row-scroll-btn right" onClick={() => scroll(1)}>
                    <FiChevronRight />
                </button>
            </div>
        </div>
    );
}
