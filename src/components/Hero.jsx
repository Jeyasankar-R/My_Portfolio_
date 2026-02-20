import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>

            <div className="container hero-content">
                <motion.h1
                    className="gradient-text"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Jeya Sankar
                </motion.h1>

                <motion.p
                    style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#cbd5e1' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    B.Tech IT | AI & Cloud Enthusiast
                </motion.p>

                <motion.p
                    style={{ marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    Building intelligent systems and scalable cloud solutions.
                </motion.p>

                <motion.div
                    className="cta-group"
                    style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <a href="#projects" className="btn btn-primary">View Projects</a>
                    <a href="#contact" className="btn btn-outline" style={{ background: 'transparent' }}>Contact Me</a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
