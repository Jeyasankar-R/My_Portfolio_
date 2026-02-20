import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "About", to: "about" },
        { name: "Projects", to: "projects" },
        { name: "Skills", to: "skills" },
        { name: "Contact", to: "contact" },
    ];

    return (
        <nav style={{
            background: scrolled ? 'rgba(5, 5, 5, 0.95)' : 'rgba(5, 5, 5, 0.3)',
            boxShadow: scrolled ? '0 10px 30px -10px rgba(0,0,0,0.8)' : 'none',
            padding: scrolled ? '1rem 0' : '1.5rem 0',
            transition: 'all 0.3s ease'
        }}>
            <div className="container">
                <div className="nav-content">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="logo gradient-text"
                        style={{ cursor: 'pointer' }}
                    >
                        JS
                    </motion.div>

                    <div className="nav-links">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                style={{ cursor: 'pointer' }}
                                offset={-70}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a href="/RESUME(JEYASANKAR).pdf" className="btn btn-outline" style={{ padding: '0.5rem 1.5rem', marginLeft: '1rem' }} target="_blank" rel="noopener noreferrer">
                            Resume
                        </a>
                    </div>

                    <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-menu"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                onClick={() => setIsOpen(false)}
                                style={{ cursor: 'pointer', fontSize: '1.2rem' }}
                                offset={-70}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a href="/RESUME(JEYASANKAR).pdf" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                            Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
