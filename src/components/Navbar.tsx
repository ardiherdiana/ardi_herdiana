import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Beranda', href: '#home' },
        { name: 'Tentang', href: '#about' },
        { name: 'Skill', href: '#skills' },
        { name: 'Projek', href: '#projects' },
        { name: 'Pengalaman', href: '#experience' },
    ];

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <a href="#home" className="navbar-logo">Portofolio</a>

                <div className="navbar-toggle" onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </div>

                <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.name} className="navbar-item">
                            <a
                                href={link.href}
                                className="navbar-link"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
