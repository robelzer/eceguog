import React from 'react';
import { Link } from 'react-router-dom';
import {
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
    FaYoutube,
    FaInstagram,
    FaTelegram,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaClock,
    FaMicrochip,
    FaArrowRight,
    FaNewspaper,
    FaUsers,
    FaGraduationCap,
    FaBook,
    FaFlask,
    FaShieldAlt,
    FaHandshake
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { title: 'About Us', path: '/about' },
        { title: 'Academics', path: '/programs' },
        { title: 'Research', path: '/research' },
        { title: 'Admissions', path: '/admissions' },
        { title: 'Student Resources', path: '/student-resources' },
        { title: 'News & Events', path: '/news' },
        { title: 'Contact Us', path: '/contact' },
        { title: 'FAQs', path: '/faqs' }
    ];

    const programs = [
        { title: 'Communication Engineering', path: '/programs/communication' },
        { title: 'Computer Engineering', path: '/programs/computer' },
        { title: 'Control Engineering', path: '/programs/control' },
        { title: 'Electrical Power', path: '/programs/power' },
        { title: 'Electronics Engineering', path: '/programs/electronics' },
        { title: 'MSc Programs', path: '/graduate' }
    ];

    const resources = [
        { title: 'Student Portal', path: '/portal' },
        { title: 'Digital Library', path: 'https://library.uog.edu.et', external: true },
        { title: 'LMS', path: '/lms' },
        { title: 'Downloads', path: '/downloads' },
        { title: 'Alumni', path: '/alumni' },
        { title: 'Career Services', path: '/career' }
    ];

    const socialLinks = [
        { icon: <FaFacebookF />, url: 'https://facebook.com', label: 'Facebook' },
        { icon: <FaTwitter />, url: 'https://twitter.com', label: 'Twitter' },
        { icon: <FaLinkedinIn />, url: 'https://linkedin.com', label: 'LinkedIn' },
        { icon: <FaYoutube />, url: 'https://youtube.com', label: 'YouTube' },
        { icon: <FaInstagram />, url: 'https://instagram.com', label: 'Instagram' },
        { icon: <FaTelegram />, url: 'https://t.me/UofGondar', label: 'Telegram' }
    ];

    const stats = [
        { icon: <FaUsers />, number: '500+', label: 'Students' },
        // { icon: <FaGraduationCap />, number: '74', label: 'Faculty' },
        { icon: <FaBook />, number: '310', label: 'ECTS Credits' },
        { icon: <FaFlask />, number: '12', label: 'Research Labs' },
        { icon: <FaShieldAlt />, number: '100%', label: 'Exit Exam Pass' },
        { icon: <FaHandshake />, number: '15+', label: 'Industry Partners' }
    ];

    const newsItems = [
        { title: 'New Curriculum Launched', date: 'Oct 2024' },
        { title: 'Research Conference 2025', date: 'Jan 2025' },
        { title: 'Industry Partnership', date: 'Mar 2025' }
    ];

    return (
        <footer className="footer">
            {/* Main Footer */}
            <div className="footer-main">
                <div className="footer-container">
                    {/* About Column */}
                    <div className="footer-column">
                        <div className="footer-logo">
                            <div className="logo-icon">
                                <FaMicrochip />
                            </div>
                            <div className="logo-text">
                                <span className="logo-main">ECEG</span>
                                <span className="logo-sub">University of Gondar</span>
                            </div>
                        </div>
                        <p className="footer-about">
                            Excellence in Electrical and Computer Engineering education, research,
                            and community service since 2006. Shaping Ethiopia's technological future.
                        </p>
                        <div className="footer-contact">
                            <div className="contact-item">
                                <FaMapMarkerAlt className="contact-icon" />
                                <span>Institute of Technology, University of Gondar, Ethiopia</span>
                            </div>
                            <div className="contact-item">
                                <FaPhone className="contact-icon" />
                                <span>+251-920-223873</span>
                            </div>
                            <div className="contact-item">
                                <FaEnvelope className="contact-icon" />
                                <span>elecuog22@gmail.com</span>
                            </div>
                            <div className="contact-item">
                                <FaClock className="contact-icon" />
                                <span>Mon-Fri: 8:30 AM - 5:00 PM</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div className="footer-column">
                        <h3 className="footer-title">Quick Links</h3>
                        <ul className="footer-links">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.path} className="footer-link">
                                        <FaArrowRight className="link-icon" />
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs Column */}
                    <div className="footer-column">
                        <h3 className="footer-title">Our Programs</h3>
                        <ul className="footer-links">
                            {programs.map((program, index) => (
                                <li key={index}>
                                    <Link to={program.path} className="footer-link">
                                        <FaArrowRight className="link-icon" />
                                        {program.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Column */}

                </div>
            </div>

            {/* Stats Section - Inspired by Ethio Telecom */}
            <div className="footer-stats">
                <div className="stats-container">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-item">
                            <div className="stat-icon">{stat.icon}</div>
                            <div className="stat-number">{stat.number}</div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>



            {/* Bottom Footer */}
            <div className="footer-bottom">
                <div className="bottom-container">
                    <div className="copyright">
                        © {currentYear} School of Electrical and Computer Engineering.
                        University of Gondar. All rights reserved.
                    </div>
                    {/* <div className="legal-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Use</Link>
                        <Link to="/accessibility">Accessibility</Link>
                        <Link to="/sitemap">Sitemap</Link>
                    </div> */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;