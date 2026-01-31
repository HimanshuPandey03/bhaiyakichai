import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo_transparent.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent background scrolling when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed'; // Stronger lock for iOS
            document.body.style.width = '100%';
        } else {
            document.body.style.overflow = 'auto';
            document.body.style.position = '';
            document.body.style.width = '';
        }

        // Cleanup function to reset overflow when component unmounts
        return () => {
            document.body.style.overflow = 'auto';
            document.body.style.position = '';
            document.body.style.width = '';
        };
    }, [isOpen]);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <img src={logo} alt="Banku Bhaiya Ki Chai" className="logo-image" />
                </Link>

                <div className={`menu-icon ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>

                <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <Link to="/" className="nav-links" onClick={() => setIsOpen(false)}>Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/about" className="nav-links" onClick={() => setIsOpen(false)}>About Us</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/menu" className="nav-links" onClick={() => setIsOpen(false)}>Menu</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/feedback" className="nav-links" onClick={() => setIsOpen(false)}>Feedback</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
