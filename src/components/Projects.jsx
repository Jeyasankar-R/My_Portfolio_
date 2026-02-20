import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: "Attention-Based CNN–LSTM Arrhythmia Detection",
        description: "Deep learning model combining CNN for feature extraction and LSTM for sequence learning, enhanced with Attention mechanisms for accurate arrhythmia detection from ECG signals.",
        tech: ["Python", "TensorFlow/Keras", "Deep Learning", "Signal Processing"],
        github: "#",
        live: "#"
    },
    {
        title: "Smart Parking System",
        description: "IoT-based solution for real-time parking space monitoring using sensors and a web dashboard for user booking and analytics.",
        tech: ["Ino/Arduino", "ESP32", "React", "Node.js", "MongoDB"],
        github: "#",
        live: "#"
    },
    {
        title: "Expense Tracker",
        description: "Full-stack application to track personal finances with visual analytics, categorization, and secure authentication.",
        tech: ["React", "Express", "MongoDB", "Auth0"],
        github: "#",
        live: "#"
    }
];

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            className="glass-card"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{project.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.description}</p>

            <div className="project-tech" style={{ marginBottom: '1.5rem' }}>
                {project.tech.map((t, i) => (
                    <span key={i} className="skill-tag" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>{t}</span>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
                    <Github size={18} /> Code
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)' }}>
                    <ExternalLink size={18} /> Demo
                </a>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects">
            <div className="container">
                <h2 className="section-title">Projects</h2>

                <div className="grid grid-3">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} project={p} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
