export default function AboutPage() {
    const facts = [
        { label: 'Full Name', value: 'Venkata Satyanarayana Prabhas Raju Uppalapati' },
        { label: 'Born', value: '23 October 1979, Chennai, India' },
        { label: 'Debut', value: 'Eeswar (2002)' },
        { label: 'Nickname', value: 'Darling, Rebel Star, Young Rebel Star' },
        { label: 'Languages', value: 'Telugu, Hindi, Tamil, Malayalam' },
        { label: 'Uncle', value: 'Legendary Actor Krishnam Raju' },
        { label: 'Biggest Hit', value: 'Baahubali 2: The Conclusion (₹1800Cr+)' },
        { label: 'Height', value: '6 ft 1 in (186 cm)' },
    ];

    return (
        <div className="about-page" style={{ paddingTop: '100px' }}>
            <div className="about-hero">
                <div className="about-img-wrap">
                    <img
                        src="/posters/prabhas_about.jpg"
                        alt="Rebel Star Prabhas"
                        className="about-img"
                        style={{
                            width: '100%', height: '100%', objectFit: 'cover',
                            objectPosition: 'center 10%'
                        }}
                    />
                    <div className="about-img-glow" />
                </div>

                <div>
                    <h1 className="about-name">Prabhas</h1>
                    <div className="about-tagline">Young Rebel Star • Pan-India Legend</div>
                    <p className="about-bio">
                        Born on <strong>23 October 1979</strong> in Chennai, Venkata Satyanarayana Prabhas Raju Uppalapati —
                        known the world over simply as <strong>Prabhas</strong> — is one of Indian cinema's most iconic and beloved superstars.
                    </p>
                    <p className="about-bio">
                        Nephew to the legendary Telugu actor <strong>Krishnam Raju</strong>, Prabhas made his debut with <em>Eeswar</em> (2002).
                        Over the next decade, films like <em>Chatrapathi</em>, <em>Billa</em>, <em>Darling</em>, <em>Mr. Perfect</em>, and <em>Mirchi</em>
                        established him as one of Telugu cinema's biggest mass heroes, earning him the fan-given title <strong>"Darling"</strong>.
                    </p>
                    <p className="about-bio">
                        His life-changing moment came when director <strong>SS Rajamouli</strong> cast him in the two-part epic
                        <em> Baahubali</em>. Prabhas dedicated <strong>five years exclusively</strong> to the project, putting his
                        entire career on hold, undergoing a massive physical transformation. The result was nothing short of history —
                        <em>Baahubali 2: The Conclusion</em> became the <strong>highest-grossing Indian film ever at the time</strong>,
                        collecting over <strong>₹1800 crore</strong> worldwide and making Prabhas a <strong>Pan-India superstar</strong>.
                    </p>
                    <p className="about-bio">
                        His subsequent films — <em>Saaho</em>, <em>Radhe Shyam</em>, <em>Adipurush</em>, <em>Salaar</em>,
                        <em> Kalki 2898 AD</em>, and his latest horror-comedy <em>The Raja Saab (2026)</em> — continued to
                        cement his status as one of the <strong>highest-paid actors in Indian cinema</strong>,
                        with films releasing simultaneously in 5+ languages to pan-India audiences.
                    </p>
                    <div className="about-facts">
                        {facts.map((f, i) => (
                            <div className="fact-card" key={i}>
                                <div className="fact-label">{f.label}</div>
                                <div className="fact-value">{f.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Career Highlights */}
            <div>
                <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', fontWeight: 700, marginBottom: '32px', textAlign: 'center' }}>
                    Career Milestones
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                    {[
                        { title: '🎬 Mass Hero Era (2002–2013)', desc: 'From Eeswar to Mirchi — 12 films of raw mass entertainment, establishing Prabhas as the biggest action hero in Telugu cinema.' },
                        { title: '⚔️ The Baahubali Chapter (2015–2017)', desc: 'The most iconic Pan-India franchise ever. Prabhas sacrificed 5 years and became a global icon. The brand reached 6+ countries and 5 languages.' },
                        { title: '🌍 Pan-India Superstar (2019–2026)', desc: 'Saaho, Radhe Shyam, Adipurush, Salaar, Kalki 2898 AD, and The Raja Saab are all Pan-India films releasing in 5+ languages with massive worldwide collections.' },
                        { title: '📈 Box Office King', desc: 'Prabhas holds a record of being the only Indian actor with multiple ₹1000Cr+ films. His total career collections across 24 films surpass ₹7,133 Crore.' },
                    ].map((c, i) => (
                        <div key={i} style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', transition: 'var(--transition)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-gold)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(245,166,35,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', color: 'var(--accent-gold)' }}>{c.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>{c.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
