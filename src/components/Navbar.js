import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    FaBars,
    FaTimes,
    FaSearch,
    FaUser,
    FaChevronDown,
    FaMicrochip,
    FaGraduationCap,
    FaBook,
    FaFlask,
    FaEnvelope,
    FaHome,
    FaInfoCircle,
    FaUsers,
    FaNewspaper,
    FaPhone,
    FaMapMarkerAlt,
    FaClock
} from 'react-icons/fa';
import './Navbar.css';
import logoImage from '../Assets/Images/image14.jpg';
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [showSearch, setShowSearch] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
        setShowSearch(false);
    }, [location]);

    const menuItems = [
        {
            title: 'Home',
            path: '/',
            icon: <FaHome />
        },
        {
            title: 'About',
            path: '/about',
            icon: <FaInfoCircle />,
            dropdown: [
                { title: 'Overview', path: '/about' },
                { title: 'Vision & Mission', path: '/about#vision' },
                { title: 'Leadership', path: '/about#leadership' },
                { title: 'Accreditations', path: '/about#accreditations' }
            ]
        },
        {
            title: 'Academics',
            icon: <FaGraduationCap />,
            dropdown: [
                { title: 'Programs Overview', path: '/programs' },
                { title: 'Communication Eng.', path: '/programs#communication' },
                { title: 'Computer Eng.', path: '/programs#computer' },
                { title: 'Control Eng.', path: '/programs#control' },
                { title: 'Power Eng.', path: '/programs#power' },
                { title: 'Electronics Eng.', path: '/programs#electronics' },
                { title: 'Curriculum', path: '/curriculum' }
            ]
        },
        {
            title: 'Research',
            path: '/research',
            icon: <FaFlask />,
            dropdown: [
                { title: 'Research Areas', path: '/research#areas' },
                { title: 'Publications', path: '/research#publications' },
                { title: 'Projects', path: '/research#projects' },
                { title: 'Labs', path: '/research#labs' }
            ]
        },


        {
            title: 'Contact',
            path: '/contact',
            icon: <FaEnvelope />
        }
    ];

    const handleDropdownClick = (index) => {
        if (window.innerWidth <= 1024) {
            setActiveDropdown(activeDropdown === index ? null : index);
        }
    };

    const handleMouseEnter = (index) => {
        if (window.innerWidth > 1024) {
            setActiveDropdown(index);
        }
    };

    return (
        <>
            {/* Top Bar */}
            <div className={`top-bar ${scrolled ? 'hidden' : ''}`}>
                <div className="top-bar-container">
                    <div className="top-bar-left">
                        <span><FaClock /> Mon-Fri: 8:30 AM - 5:00 PM</span>
                        <span><FaMapMarkerAlt /> ECEG, IoT, UoG</span>
                    </div>
                    <div className="top-bar-right">
                        <a href="tel:+251XXX123456"><FaPhone /> +251-920-223873</a>

                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="navbar-container">
                    {/* Logo */}
                    <Link to="/" className="navbar-logo">
                        <div className="logo-wrapper">
                            <div className="logo-icon">
                                <img src={logoImage} alt="ECE Logo" className="logo-image" />
                            </div>
                            <div className="logo-text">
                                <span className="logo-main">Departmet of Electrical and Computer Engineering</span>
                                <span className="logo-sub">University of Gondar</span>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="nav-menu-desktop">
                        <ul className="nav-list">
                            {menuItems.map((item, index) => (
                                <li
                                    key={index}
                                    className={`nav-item ${item.dropdown ? 'has-dropdown' : ''}`}
                                    onMouseEnter={() => handleMouseEnter(index)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    {item.dropdown ? (
                                        <>
                                            <button
                                                className={`nav-link ${activeDropdown === index ? 'active' : ''}`}
                                                onClick={() => handleDropdownClick(index)}
                                            >
                                                <span className="nav-icon">{item.icon}</span>
                                                <span>{item.title}</span>
                                                <FaChevronDown className={`dropdown-arrow ${activeDropdown === index ? 'rotated' : ''}`} />
                                            </button>

                                            {activeDropdown === index && (
                                                <div className="dropdown-menu">
                                                    {item.dropdown.map((dropItem, idx) => (
                                                        <Link
                                                            key={idx}
                                                            to={dropItem.path}
                                                            className="dropdown-item"
                                                            onClick={() => setActiveDropdown(null)}
                                                        >
                                                            {dropItem.title}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <Link
                                            to={item.path}
                                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                                        >
                                            <span className="nav-icon">{item.icon}</span>
                                            <span>{item.title}</span>
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>

                        <div className="nav-actions">
                            <button className="search-btn" onClick={() => setShowSearch(!showSearch)}>
                                <FaSearch />
                            </button>
                            <Link to="/portal" className="portal-btn">
                                <FaUser />
                                {/* <span>Student Portal</span> */}
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`nav-menu-mobile ${isOpen ? 'active' : ''}`}>
                    <div className="mobile-header">
                        <div className="mobile-logo">
                            <img src={logoImage} alt="ECE Logo" className="mobile-logo-image" />
                            <span>ECEG</span>
                        </div>
                        <button className="mobile-close" onClick={() => setIsOpen(false)}>
                            <FaTimes />
                        </button>
                    </div>

                    <ul className="mobile-nav-list">
                        {menuItems.map((item, index) => (
                            <li key={index} className="mobile-nav-item">
                                {item.dropdown ? (
                                    <>
                                        <button
                                            className={`mobile-nav-link ${activeDropdown === index ? 'active' : ''}`}
                                            onClick={() => handleDropdownClick(index)}
                                        >
                                            <span className="nav-icon">{item.icon}</span>
                                            <span>{item.title}</span>
                                            <FaChevronDown className={`dropdown-arrow ${activeDropdown === index ? 'rotated' : ''}`} />
                                        </button>

                                        {activeDropdown === index && (
                                            <div className="mobile-dropdown">
                                                {item.dropdown.map((dropItem, idx) => (
                                                    <Link
                                                        key={idx}
                                                        to={dropItem.path}
                                                        className="mobile-dropdown-item"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {dropItem.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        to={item.path}
                                        className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <span className="nav-icon">{item.icon}</span>
                                        <span>{item.title}</span>
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>

                </div>

                {/* Search Overlay */}
                <div className={`search-overlay ${showSearch ? 'active' : ''}`}>
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search courses, programs, faculty..."
                            className="search-input"
                        />
                        <button className="search-submit">
                            <FaSearch />
                        </button>
                        <button className="search-close" onClick={() => setShowSearch(false)}>
                            <FaTimes />
                        </button>
                    </div>
                </div>

                {/* Overlay */}
                {isOpen && <div className="nav-overlay" onClick={() => setIsOpen(false)} />}
            </nav>
        </>
    );
};

export default Navbar;