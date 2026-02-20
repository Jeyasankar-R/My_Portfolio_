import React from 'react';

const About = () => {
    return (
        <section id="about" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="grid grid-2" style={{ alignItems: 'center' }}>
                    <div>
                        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                            I am a final year <strong style={{ color: 'var(--accent)' }}>B.Tech IT</strong> student with a strong focus on <strong style={{ color: 'var(--text-primary)' }}>Artificial Intelligence</strong> and <strong style={{ color: 'var(--text-primary)' }}>Cloud Computing</strong>.
                        </p>
                        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                            My passion lies in building scalable web applications and intelligent systems that solve real-world problems. I enjoy working across the full stack while integrating AI capabilities.
                        </p>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                            Looking for challenging opportunities to apply my skills in AI/ML and Full Stack Development.
                        </p>

                        <div style={{ marginTop: '2rem' }}>
                            <div className="skill-tag">AI/ML</div>
                            <div className="skill-tag">Cloud Computing</div>
                            <div className="skill-tag">Full Stack Web Dev</div>
                        </div>
                    </div>

                    <div className="glass-card floating" style={{ textAlign: 'center' }}>
                        {/* Profile Image */}
                        <img
                            src="/profile.jpeg"
                            alt="Jeya Sankar"
                            style={{
                                width: '220px',
                                height: '220px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                margin: '0 auto 1.5rem',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
                            }}
                        />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Jeya Sankar</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Developer & AI Enthusiast</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
