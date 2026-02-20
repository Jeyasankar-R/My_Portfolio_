import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Languages",
        items: ["Python", "JavaScript", "Java", "C++", "SQL"]
    },
    {
        category: "Web Technologies",
        items: ["React", "HTML5", "CSS3", "Node.js", "Express", "Tailwind CSS", "MongoDB"]
    },
    {
        category: "AI & Data Science",
        items: ["TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy", "OpenCV"]
    },
    {
        category: "Tools & Cloud",
        items: ["Git", "GitHub", "AWS", "Docker", "VS Code", "Jupyter"]
    }
];

const Skills = () => {
    return (
        <section id="skills" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">Skills</h2>

                <div className="grid grid-2">
                    {skillsData.map((category, i) => (
                        <motion.div
                            key={i}
                            className="glass-card"
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>{category.category}</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                {category.items.map((skill, j) => (
                                    <motion.span
                                        key={j}
                                        className="skill-tag"
                                        whileHover={{ scale: 1.1, background: 'rgba(139, 92, 246, 0.2)' }}
                                        style={{ cursor: 'default' }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
