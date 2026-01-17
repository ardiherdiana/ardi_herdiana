import React from 'react';
import { SiLaravel, SiPhp, SiReact, SiMailgun } from 'react-icons/si';
import { ExternalLink } from 'lucide-react';
import './Projects.css';

const Projects: React.FC = () => {
    const projectList = [
        {
            title: 'Dashboard Admin',
            description: 'Sistem manajemen terintegrasi untuk pengelolaan stok barang, laporan penjualan, dan pencatatan keuangan bisnis.',
            tech: [
                { name: 'Laravel', icon: <SiLaravel /> },
            ],
            link: 'https://admin.buymium.store',
            color: '#FF2D20' // Laravel Color
        },
        {
            title: 'Temporary Email Service',
            description: 'Layanan email sementara (disposable email) yang dibangun menggunakan integrasi Mailgun API.',
            tech: [
                { name: 'PHP Native', icon: <SiPhp /> },
                { name: 'React', icon: <SiReact /> },
                { name: 'Mailgun', icon: <SiMailgun /> },
            ],
            link: 'https://www.buymium.store',
            color: '#61DAFB' // React Color
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title reveal">Projek Terbaru</h2>
                <div className="projects-grid">
                    {projectList.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card reveal delay-${(index + 1) * 200}`}
                            style={{ '--project-color': project.color } as React.CSSProperties}
                        >
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>

                                <div className="project-tech-mini">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="tech-badge">
                                            {t.icon} {t.name}
                                        </span>
                                    ))}
                                </div>

                                <p className="project-description">{project.description}</p>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                >
                                    Kunjungi Website <ExternalLink size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
