import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <h3>Ardi Herdiana</h3>
                    <p>Membangun masa depan dengan kode.</p>
                </div>
                <div className="footer-copyright">
                    <p>&copy; {new Date().getFullYear()} Ardi Herdiana. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
