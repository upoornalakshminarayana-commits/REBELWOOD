import { useState, useCallback, useEffect, useRef } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HomePage from './components/HomePage';
import MoviesPage from './components/MoviesPage';
import WatchNowPage from './components/WatchNowPage';
import AwardsPage from './components/AwardsPage';
import AboutPage from './components/AboutPage';
import GalleryPage from './components/GalleryPage';
import SearchPage from './components/SearchPage';
import VideoPlayer from './components/VideoPlayer';
import Footer from './components/Footer';
import { movies } from './data/movies';
import { FiVolumeX, FiVolume2 } from 'react-icons/fi';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [currentMovie, setCurrentMovie] = useState(null);
  const [muted, setMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const bgVideoRef = useRef(null);
  const [watchedMovies, setWatchedMovies] = useState(() => {
    try {
      const saved = localStorage.getItem('rw_watched');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const handlePlay = useCallback((movie) => {
    setCurrentMovie(movie);
    document.title = `${movie.title} — Rebelwood World`;
  }, []);

  // Listen for related-movie play events dispatched from inside the player
  useEffect(() => {
    const handler = (e) => handlePlay(e.detail);
    document.addEventListener('playMovie', handler);
    return () => document.removeEventListener('playMovie', handler);
  }, [handlePlay]);

  const handleClose = useCallback(() => {
    setCurrentMovie(null);
    document.title = 'Rebelwood World — Stream the Prabhas Cinematic Universe';
  }, []);

  const handleWatched = useCallback((movie) => {
    setWatchedMovies((prev) => {
      if (prev.find((m) => m.id === movie.id)) return prev;
      const updated = [movie, ...prev].slice(0, 10);
      localStorage.setItem('rw_watched', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `${page.charAt(0).toUpperCase() + page.slice(1)} — Rebelwood World`;
  };

  const toggleMute = () => {
    if (bgVideoRef.current) {
      bgVideoRef.current.muted = !muted;
      setMuted((m) => !m);
    }
  };

  const featuredMovie = movies.find((m) => m.id === 24);

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <><HeroSection featuredMovie={featuredMovie} onPlay={handlePlay} /><HomePage onPlay={handlePlay} watchedMovies={watchedMovies} /></>;
      case 'movies': return <MoviesPage onPlay={handlePlay} />;
      case 'watchnow': return <WatchNowPage onPlay={handlePlay} />;
      case 'awards': return <AwardsPage />;
      case 'about': return <AboutPage />;
      case 'gallery': return <GalleryPage onPlay={handlePlay} />;
      case 'search': return <SearchPage onPlay={handlePlay} />;
      default: return <><HeroSection featuredMovie={featuredMovie} onPlay={handlePlay} /><HomePage onPlay={handlePlay} watchedMovies={watchedMovies} /></>;
    }
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════
          GLOBAL FIXED BACKGROUND VIDEO — runs on every
          page, every scroll position, always underneath
          ═══════════════════════════════════════════════ */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,           /* behind everything */
        overflow: 'hidden',
        background: '#050810',
      }}>
        {/* The video itself */}
        <video
          ref={bgVideoRef}
          src="/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            opacity: videoReady ? 1 : 0,
            transition: 'opacity 1.4s ease',
            filter: 'brightness(0.62) saturate(1.5) contrast(1.05)',
          }}
        />

        {/* Dark gradient overlays for readability */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            linear-gradient(to bottom,
              rgba(5,8,16,0.30) 0%,
              rgba(5,8,16,0.10) 35%,
              rgba(5,8,16,0.45) 75%,
              rgba(5,8,16,0.88) 100%
            )`,
        }} />
        {/* Side vignettes */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(ellipse 130% 110% at 50% 50%,
              transparent 40%,
              rgba(5,8,16,0.40) 100%
            )`,
        }} />
        {/* Subtle film-grain scanlines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* ── GLOBAL MUTE BUTTON (bottom-right, always visible) ── */}
      {!currentMovie && (
        <button
          onClick={toggleMute}
          title={muted ? 'Unmute background video' : 'Mute background video'}
          style={{
            position: 'fixed',
            bottom: 28,
            right: 28,
            zIndex: 900,
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: 'rgba(5,8,16,0.75)',
            backdropFilter: 'blur(12px)',
            border: `1px solid ${muted ? 'rgba(255,255,255,0.15)' : 'rgba(255,107,53,0.6)'}`,
            color: muted ? 'rgba(255,255,255,0.6)' : '#ff6b35',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.15rem',
            transition: 'all 0.25s',
            boxShadow: muted ? 'none' : '0 0 18px rgba(255,107,53,0.35)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,107,53,0.2)';
            e.currentTarget.style.borderColor = 'rgba(255,107,53,0.7)';
            e.currentTarget.style.color = '#ff6b35';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(5,8,16,0.75)';
            e.currentTarget.style.borderColor = muted ? 'rgba(255,255,255,0.15)' : 'rgba(255,107,53,0.6)';
            e.currentTarget.style.color = muted ? 'rgba(255,255,255,0.6)' : '#ff6b35';
          }}
        >
          {muted ? <FiVolumeX /> : <FiVolume2 />}
        </button>
      )}

      {/* ── VIDEO SOURCE CREDIT (bottom-left) ── */}
      {videoReady && !currentMovie && (
        <div style={{
          position: 'fixed',
          bottom: 34,
          left: 28,
          zIndex: 900,
          background: 'rgba(0,0,0,0.45)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 8,
          padding: '5px 12px',
          fontSize: '0.68rem',
          color: 'rgba(255,255,255,0.38)',
          letterSpacing: '0.5px',
          pointerEvents: 'none',
          userSelect: 'none',
        }}>
          🎬 Salaar Title Card — Prabhas
        </div>
      )}

      {/* ── MAIN CONTENT ── */}
      <Navbar activePage={activePage} setPage={navigate} />
      <main style={{ minHeight: '100vh', position: 'relative' }}>
        {renderPage()}
      </main>
      <Footer setPage={navigate} />

      {/* ── MOVIE PLAYER MODAL ── */}
      {currentMovie && (
        <VideoPlayer
          movie={currentMovie}
          onClose={handleClose}
          onWatched={handleWatched}
        />
      )}
    </>
  );
}
