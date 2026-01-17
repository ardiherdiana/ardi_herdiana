import React from 'react';
import { SiLaravel, SiNextdotjs, SiFlutter } from 'react-icons/si';
import { FaReact } from 'react-icons/fa';
import './Skills.css';

const Skills: React.FC = () => {
    const skills = [
        { name: 'Laravel', icon: <SiLaravel size={40} />, color: '#FF2D20' },
        { name: 'Next.js', icon: <SiNextdotjs size={40} />, color: '#000000' },
        { name: 'React', icon: <FaReact size={40} />, color: '#61DAFB' },
        { name: 'Flutter', icon: <SiFlutter size={40} />, color: '#02569B' }
    ];

    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="section-title">Keahlian</h2>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div
                            key={skill.name}
                            className={`skill-card reveal delay-${(index + 1) * 100}`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="skill-icon" style={{ color: skill.color }}>
                                {skill.icon}
                            </div>
                            <h3 className="skill-name">{skill.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
