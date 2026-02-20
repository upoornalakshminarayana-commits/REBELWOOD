export default function AwardsPage() {
    const timeline = [
        {
            year: '2002',
            event: 'Debut: Eeswar',
            desc: 'Prabhas made his acting debut in Telugu cinema with the film Eeswar, directed by Dharani. His raw energy and physicality immediately caught attention.',
            chips: [{ label: 'Debut Film', type: 'award' }],
        },
        {
            year: '2005',
            event: 'Chatrapathi — SS Rajamouli Collaboration Begins',
            desc: 'Chatrapathi, directed by SS Rajamouli, became a massive blockbuster. Prabhas delivered a career-defining performance as the fearless rebel, cementing his "Rebel Star" title.',
            chips: [{ label: 'Filmfare Award Nomination', type: 'award' }, { label: '₹60Cr+ Gross', type: 'record' }],
        },
        {
            year: '2009',
            event: 'Billa — Style Icon Status',
            desc: 'Billa gave Prabhas an all-new stylized screen image. His suave, menacing portrayal of the crime lord won him widespread critical acclaim and a new fanbase.',
            chips: [{ label: 'Style Transformation', type: 'award' }],
        },
        {
            year: '2010',
            event: 'The "Darling" Era Begins',
            desc: 'Darling (2010) gave Prabhas his iconic nickname that his fans still use — "Darling". The film was a massive commercial success, crossing ₹100Cr for the first time in his career.',
            chips: [{ label: '₹100Cr+ Gross', type: 'record' }, { label: 'Darling Nickname Coined', type: 'award' }],
        },
        {
            year: '2012-2015',
            event: 'The Baahubali Commitment — 5 Years for One Film',
            desc: 'Prabhas put his entire career on hold for 5 years exclusively for Baahubali. He gained over 25kg of muscle mass, underwent massive transformation, and rejected all other offers.',
            chips: [{ label: 'Pan-India Star Born', type: 'award' }, { label: 'Unprecedented Dedication', type: 'record' }],
        },
        {
            year: '2015',
            event: 'Baahubali: The Beginning — Indian Cinema Redefined',
            desc: 'Baahubali: The Beginning broke every existing Indian box office record at its time of release. It grossed ₹650Cr worldwide and the "Why did Kattappa kill Baahubali?" question became a national sensation.',
            chips: [{ label: 'SIIMA Award', type: 'award' }, { label: '₹650Cr Worldwide', type: 'record' }, { label: 'Biggest Indian Film', type: 'record' }],
        },
        {
            year: '2017',
            event: 'Baahubali 2: The Conclusion — History Made',
            desc: 'Baahubali 2 shattered all box office records, becoming the first Indian film to cross ₹1000Cr, ₹1500Cr and ultimately ₹1800Cr+ worldwide. It is the highest-grossing Indian film of its era.',
            chips: [{ label: 'SIIMA Best Actor', type: 'award' }, { label: '₹1800Cr+ Worldwide', type: 'record' }, { label: 'First Indian Film ₹1000Cr', type: 'record' }, { label: 'National Film Award', type: 'award' }],
        },
        {
            year: '2019',
            event: 'Saaho — Pan-India Multilingual Star',
            desc: 'Saaho released simultaneously in Telugu, Hindi, Tamil & Malayalam — a first for Prabhas. Its pre-release collections crossed ₹100Cr in satellite rights alone.',
            chips: [{ label: '₹410Cr Worldwide', type: 'record' }, { label: 'True Pan-India Star', type: 'award' }],
        },
        {
            year: '2022',
            event: 'Radhe Shyam — International Romantic Icon',
            desc: 'Radhe Shyam was shot extensively across Italy and London, with Prabhas paired opposite Pooja Hegde. It showcased his Pan-India romantic appeal and was released in 5 languages.',
            chips: [{ label: '₹150Cr Worldwide', type: 'record' }],
        },
        {
            year: '2023',
            event: 'Adipurush — Epic Retelling',
            desc: 'Prabhas portrayed Lord Rama in this grand mythological epic. Despite mixed reviews, the film demonstrated his massive star power with a worldwide gross of ₹370Cr.',
            chips: [{ label: '₹370Cr Worldwide', type: 'record' }, { label: 'Epic Scale', type: 'award' }],
        },
        {
            year: '2023',
            event: 'Salaar: Part 1 — Ceasefire',
            desc: 'Directed by KGF director Prashanth Neel, Salaar showcased Prabhas in his most raw, violent mass avatar. A global powerhouse, it collected over ₹625Cr.',
            chips: [{ label: '₹625Cr Worldwide', type: 'record' }, { label: 'Mass Blockbuster', type: 'award' }],
        },
        {
            year: '2024',
            event: 'Kalki 2898 AD — Cinematic History',
            desc: 'Kalki 2898 AD, directed by Nag Ashwin, became a global phenomenon crossing ₹1042Cr worldwide. A historic sci-fi mythology spectacle with an ensemble cast including Amitabh Bachchan, Deepika Padukone, and Kamal Haasan.',
            chips: [{ label: '₹1042Cr Worldwide', type: 'record' }, { label: 'SIIMA Award', type: 'award' }, { label: 'Highest Opening of 2024', type: 'record' }],
        },
        {
            year: '2026',
            event: 'The Raja Saab — Horror Is The New Humor',
            desc: 'Prabhas expanded his versatility with this romantic horror-comedy. As of early 2026, it recorded an impressive collection of ₹205.66 Crore, proving his box office consistency.',
            chips: [{ label: '₹205Cr+ Gross', type: 'record' }, { label: 'Genre Pioneer', type: 'award' }],
        },
    ];

    return (
        <div className="awards-page" style={{ paddingTop: '100px' }}>
            <h1 className="awards-title">
                🏆 Records & Achievements
            </h1>
            <p className="awards-subtitle">
                A timeline of Prabhas's legendary journey — from debut to Pan-India superstardom.
            </p>

            <div className="timeline">
                {timeline.map((item, i) => (
                    <div
                        className="timeline-item"
                        key={i}
                        style={{ animationDelay: `${i * 0.08}s` }}
                    >
                        <div className="timeline-dot" />
                        <div className="timeline-year">{item.year}</div>
                        <div className="timeline-card">
                            <div className="timeline-event">{item.event}</div>
                            <div className="timeline-desc">{item.desc}</div>
                            {item.chips && (
                                <div className="timeline-badge">
                                    {item.chips.map((c, j) => (
                                        <span key={j} className={c.type === 'award' ? 'award-chip' : 'record-chip'}>
                                            {c.type === 'award' ? '🏅' : '📊'} {c.label}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Records summary */}
            <div style={{ marginTop: '80px', padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.6rem', marginBottom: '32px', textAlign: 'center', color: 'var(--accent-gold)' }}>Blockbuster Records</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '24px' }}>
                    {[
                        { num: '₹1805Cr+', label: 'Baahubali 2 Worldwide', icon: '⚔️' },
                        { num: '₹1042Cr+', label: 'Kalki 2898 AD', icon: '🚀' },
                        { num: '24', label: 'Films in Career', icon: '🎬' },
                        { num: '₹7133Cr+', label: 'Total Career Gross', icon: '💰' },
                        { num: '₹205.66Cr', label: 'The Raja Saab (Jan 26)', icon: '👑' },
                        { num: '5', label: 'Languages Simultaneously', icon: '🗣️' },
                    ].map((r, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '24px 16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{r.icon}</div>
                            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '1.6rem', fontWeight: 900, color: 'var(--accent-gold)', marginBottom: '6px' }}>{r.num}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
