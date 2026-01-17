import React, { useMemo } from 'react';
import { Download } from 'lucide-react';
import './Hero.css';
import ardiPhoto from '../assets/ardi.jpeg';

const Hero: React.FC = () => {
    const age = useMemo(() => {
        const birthDate = new Date('2005-01-24');
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }, []);

    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-text">
                    <h1 className="hero-name reveal">Ardi Herdiana</h1>
                    <h2 className="hero-status reveal delay-100">
                        Mahasiswa Informatika di Universitas Horizon Indonesia
                    </h2>
                    <p className="hero-description reveal delay-200">
                        Halo! Saya adalah seorang pengembang web dan mobile berusia {age} tahun yang bersemangat menciptakan solusi digital yang inovatif.
                        Selamat datang di portofolio saya!
                    </p>
                    <div className="hero-actions reveal delay-300">
                        <a href="/cv.pdf" className="btn btn-primary" download>
                            Download CV <Download size={18} style={{ marginLeft: '8px' }} />
                        </a>
                    </div>
                </div>
                <div className="hero-image reveal delay-400">
                    <div className="image-wrapper">
                        <img src={ardiPhoto} alt="Ardi Herdiana" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
