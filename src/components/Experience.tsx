import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import './Experience.css';

const Experience: React.FC = () => {
    return (
        <section id="experience" className="experience">
            <div className="container">
                <h2 className="section-title reveal">Pengalaman Kerja</h2>
                <div className="experience-card reveal delay-200">
                    <div className="exp-header">
                        <div className="exp-role-info">
                            <h3 className="exp-company">PT Adyawinsa Plastics Industry</h3>
                            <p className="exp-position">Mobile Developer (Flutter)</p>
                        </div>
                        <div className="exp-date">
                            <Calendar size={18} className="icon-inline" />
                            <span>4 Agustus 2025 - 4 Februari 2026</span>
                        </div>
                    </div>
                    <div className="exp-body">
                        <p>
                            Selama masa magang ini, saya fokus pada pengembangan aplikasi mobile menggunakan Flutter.
                            Tanggung jawab utama saya meliputi:
                        </p>
                        <ul>
                            <li>Integrasi RESTful API untuk menghubungkan aplikasi dengan backend.</li>
                            <li>Konsumsi endpoint dan validasi data menggunakan Postman.</li>
                            <li>Manajemen state aplikasi (State Management) untuk memastikan performa yang optimal.</li>
                            <li>Berkolaborasi dengan tim untuk menterjemahkan desain UI/UX menjadi kode yang fungsional.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
