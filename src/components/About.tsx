import React from 'react';
import './About.css';

const About: React.FC = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title">Tentang Saya</h2>
                <div className="about-content">
                    <p>
                        Saya adalah mahasiswa Informatika di <strong>Universitas Horizon Indonesia</strong> dengan semangat tinggi
                        dalam dunia teknologi. Saya memiliki dedikasi untuk terus belajar dan mengembangkan kemampuan saya
                        di bidang Software Engineering, khususnya dalam pengembangan Fullstack Web dan Mobile Development.
                    </p>
                    <p>
                        Selain berkuliah, saya aktif mengeksplorasi Framework modern seperti React, Next.js, dan Flutter
                        untuk menciptakan aplikasi yang tidak hanya fungsional tetapi juga memberikan pengalaman pengguna yang baik.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
