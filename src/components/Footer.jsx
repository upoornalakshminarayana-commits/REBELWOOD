export default function Footer({ setPage }) {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div>
                    <div className="footer-logo">⚡ REBELWOOD WORLD</div>
                    <p className="footer-tagline">
                        The ultimate OTT streaming platform dedicated exclusively to the Prabhas cinematic universe.
                        Stream 23 iconic films — from Eeswar (2002) to Kalki 2898 AD (2024).
                    </p>
                    <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {['🎬 23 Movies', '⭐ HD Streaming', '📱 Mobile Ready', '🔖 Save Progress'].map((tag) => (
                            <span key={tag} style={{ padding: '4px 12px', borderRadius: 999, fontSize: '0.72rem', background: 'rgba(245,166,35,0.08)', border: '1px solid rgba(245,166,35,0.15)', color: 'var(--accent-gold)' }}>{tag}</span>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="footer-col-title">Navigate</div>
                    {['home', 'movies', 'watchnow', 'awards', 'about', 'gallery', 'search'].map((p) => (
                        <a key={p} className="footer-link" onClick={() => setPage(p)}>
                            {p.charAt(0).toUpperCase() + p.slice(1)}
                        </a>
                    ))}
                </div>
                <div>
                    <div className="footer-col-title">Movies Era</div>
                    {[
                        'Classic Era (2002–2009)',
                        'Mass Hero Era (2010–2014)',
                        'Baahubali Era (2015–2017)',
                        'Pan-India Era (2019–2024)',
                    ].map((e) => (
                        <span key={e} className="footer-link" onClick={() => setPage('movies')}>{e}</span>
                    ))}
                </div>
                <div>
                    <div className="footer-col-title">About</div>
                    <span className="footer-link" onClick={() => setPage('about')}>About Prabhas</span>
                    <span className="footer-link" onClick={() => setPage('awards')}>Awards & Records</span>
                    <span className="footer-link" onClick={() => setPage('gallery')}>Gallery</span>
                    <span className="footer-link">Fan Community</span>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-copy">
                    © 2024 Rebelwood World. Made with ❤️ for Prabhas fans worldwide.
                </div>
                <div className="footer-disclaimer">
                    ⚠️ This is a fan-made demo platform. All movie content, characters and IP belong to their respective production houses and copyright holders.
                </div>
            </div>
        </footer>
    );
}
