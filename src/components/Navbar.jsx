import { useState, useEffect } from 'react';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar({ activePage, setPage }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = [
        { id: 'home', label: 'Home' },
        { id: 'movies', label: 'Movies' },
        { id: 'watchnow', label: 'Watch Now' },
        { id: 'awards', label: 'Awards' },
        { id: 'about', label: 'About' },
        { id: 'gallery', label: 'Gallery' },
    ];

    const navigate = (id) => {
        setPage(id);
        setMenuOpen(false);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-logo" onClick={() => navigate('home')}>
                ⚡ REBELWOOD
            </div>

            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                {links.map((l) => (
                    <button
                        key={l.id}
                        className={`nav-link ${activePage === l.id ? 'active' : ''}`}
                        onClick={() => navigate(l.id)}
                    >
                        {l.label}
                    </button>
                ))}
            </div>

            <div className="nav-actions">
                <button className="btn-search" onClick={() => navigate('search')} title="Search">
                    <FiSearch />
                </button>
                <button className="hamburger" onClick={() => setMenuOpen((o) => !o)}>
                    {menuOpen ? <><span /><span /><span /></> : <><span /><span /><span /></>}
                    {menuOpen ? <FiX size={22} style={{ color: '#fff' }} /> : <FiMenu size={22} style={{ color: '#fff' }} />}
                </button>
            </div>
        </nav>
    );
}
