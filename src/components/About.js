import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FaHistory,
    FaTrophy,
    FaUsers,
    FaHandshake,
    FaGraduationCap,
    FaBook,
    FaMicrochip,
    FaNetworkWired,
    FaRobot,
    FaBolt,
    FaAward,
    FaChartLine,
    FaCalendarAlt,
    FaUserTie,
    FaBuilding,
    FaGlobeAfrica,
    FaLightbulb,
    FaRocket,
    FaUniversity,
    FaUserGraduate
} from 'react-icons/fa';
import './About.css';

// Import images
import heroImage from '../Assets/Images/image5.png';
import fikaduImage from '../Assets/Images/Fikadu.png';
import tamratImage from '../Assets/Images/Tamirat.png';
import yonasImage from '../Assets/Images/yonas.png';
import satenawImage from '../Assets/Images/satenaw2.png';
import brhanuImage from '../Assets/Images/brhanu.png';
import ahmedImage from '../Assets/Images/ahmed.png';
import ethioLogo from '../Assets/Images/ethio.png';
import utilityLogo from '../Assets/Images/utility.png';
import dashenLogo from '../Assets/Images/dashen.png';
import maltLogo from '../Assets/Images/malt.png';
import airlineLogo from '../Assets/Images/airline.png';
import cbeLogo from '../Assets/Images/cbe.png';

const About = () => {
    const controls = useAnimation();
    const [heroRef, heroInView] = useInView({ threshold: 0.5 });
    const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true });

    useEffect(() => {
        if (statsInView) {
            controls.start('visible');
        }
    }, [controls, statsInView]);

    const milestones = [
        { year: '2006', event: 'First Edition Curriculum Launched', icon: <FaCalendarAlt />, color: '#FF6B35' },
        { year: '2017', event: 'Seventh Revision & Program Split', icon: <FaBook />, color: '#004E89' },
        { year: '2022', event: 'Eighth Revision', icon: <FaGraduationCap />, color: '#00A6A6' },
        { year: '2024', event: 'Ninth Revision - Harmonized Curriculum', icon: <FaMicrochip />, color: '#FFB400' },
        { year: '2024', event: 'Merger of EE and CE Programs', icon: <FaNetworkWired />, color: '#7FB800' },
        { year: '2025', event: 'Outcome-Based Education Implementation', icon: <FaRocket />, color: '#FF6B35' }
    ];

    const leadership = [
        { name: 'Dr. Fekadu Mihret', role: 'Chairperson', university: 'Bahir Dar University', image: fikaduImage, expertise: 'Communication Systems' },
        { name: 'Mr. Tamrat Yenealem', role: 'Coordinator', university: 'Hawasa University', image: tamratImage, expertise: 'Power Systems' },
        { name: 'Mr. Yonas Desta', role: 'Coordinator', university: 'Aksum University', image: yonasImage, expertise: 'Control Engineering' },
        { name: 'Mr. Satenaw Sando', role: 'Secretary', university: 'Arba Minch University', image: satenawImage, expertise: 'Computer Engineering' },
        { name: 'Mr. Brhanu Belete', role: 'Member', university: 'Jimma University', image: brhanuImage, expertise: 'Electronics' },
        { name: 'Mr. Ahmed Aden', role: 'Member', university: 'Jijiga University', image: ahmedImage, expertise: 'Telecommunications' }
    ];

    const stakeholders = [
        { name: 'Ethio Telecom', representative: 'Mr. Melkamu Wandaro', logo: ethioLogo, partnership: 'Gold Partner' },
        { name: 'Ethiopian Electric Utility', representative: 'Mr. Alemayehu Abate', logo: utilityLogo, partnership: 'Strategic Partner' },
        { name: 'Dashen Brewery', representative: 'Industry Partner', logo: dashenLogo, partnership: 'Research Partner' },
        { name: 'Gondar Malt Factory', representative: 'Industry Partner', logo: maltLogo, partnership: 'Training Partner' },
        { name: 'Ethiopian Airlines', representative: 'Aviation Partner', logo: airlineLogo, partnership: 'Gold Partner' },
        { name: 'Commercial Bank of Ethiopia', representative: 'Financial Partner', logo: cbeLogo, partnership: 'Sponsor' }
    ];

    const stats = [
        { icon: <FaTrophy />, value: '310+', label: 'ECTS Credits', color: '#FF6B35' },
        { icon: <FaUsers />, value: '74', label: 'Academic Staff', color: '#004E89' },
        { icon: <FaHandshake />, value: '25+', label: 'Industry Partners', color: '#00A6A6' },
        { icon: <FaHistory />, value: '9', label: 'Curriculum Revisions', color: '#FFB400' },
        { icon: <FaGraduationCap />, value: '500+', label: 'Active Students', color: '#7FB800' },
        { icon: <FaAward />, value: '100%', label: 'Exit Exam Pass', color: '#FF6B35' }
    ];

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero" ref={heroRef}>
                <div className="hero-background">
                    <div className="hero-overlay-dark"></div>
                    <img src={heroImage} alt="ECE Department" className="hero-bg-image" />
                </div>
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            <FaUniversity className="badge-icon" />
                            <span>Since 2006</span>
                        </div>
                        <h1>About Us</h1>
                        <p>Excellence in Electrical and Computer Engineering Education</p>
                        <div className="hero-stats">
                            <div className="hero-stat">
                                <span className="hero-stat-number">18+</span>
                                <span className="hero-stat-label">Years of Excellence</span>
                            </div>
                            <div className="hero-stat-divider"></div>
                            <div className="hero-stat">
                                <span className="hero-stat-number">2000+</span>
                                <span className="hero-stat-label">Graduates</span>
                            </div>
                            <div className="hero-stat-divider"></div>
                            <div className="hero-stat">
                                <span className="hero-stat-number">100%</span>
                                <span className="hero-stat-label">Employment Rate</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* History Section */}
            <section className="history-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Journey</span>
                        <h2 className="section-title">History & Evolution</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className="history-content">
                        <motion.div
                            className="history-text"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <p>
                                The School of Electrical and Computer Engineering has been serving the country
                                and advancing the University's reputation since its establishment. It has trained
                                a significant number of Electrical and Computer Engineers who are playing key roles
                                in various economic sectors of Ethiopia.
                            </p>
                            <p>
                                In November 2024, following the Ministry of Education's directive to merge programs
                                with 67% or more course similarities, the previously separate Electrical Engineering
                                and Computer Engineering programs were merged to form the unified Electrical and
                                Computer Engineering program.
                            </p>
                            <div className="accreditation-badges">
                                <span className="badge">HERQA Accredited</span>
                                <span className="badge">Washington Accord</span>
                                <span className="badge">ISO 9001:2015</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="milestones"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h3>Program Evolution Timeline</h3>
                            <div className="timeline">
                                {milestones.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="timeline-item"
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div className="timeline-dot" style={{ backgroundColor: item.color }}></div>
                                        <div className="timeline-content">
                                            <span className="timeline-year">{item.year}</span>
                                            <p className="timeline-event">{item.event}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section" ref={statsRef}>
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-card"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0, transition: { delay: index * 0.1 } }
                                }}
                                initial="hidden"
                                animate={controls}
                            >
                                <div className="stat-icon-wrapper" style={{ backgroundColor: stat.color + '10' }}>
                                    {stat.icon}
                                </div>
                                <h3 style={{ color: stat.color }}>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="leadership-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">National Collaboration</span>
                        <h2 className="section-title">Curriculum Review Committee</h2>
                        <p className="section-subtitle">Experts from across Ethiopian Universities</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="leadership-grid">
                        {leadership.map((person, index) => (
                            <motion.div
                                key={index}
                                className="leader-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="leader-image-wrapper">
                                    <img src={person.image} alt={person.name} className="leader-image" />
                                    <div className="expertise-tag">{person.expertise}</div>
                                </div>
                                <h3>{person.name}</h3>
                                <p className="leader-role">{person.role}</p>
                                <p className="leader-university">{person.university}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stakeholders Section */}
            <section className="stakeholders-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag light">Our Partners</span>
                        <h2 className="section-title light">Industry Partners & Stakeholders</h2>
                        <div className="section-divider light"></div>
                    </div>
                    <div className="stakeholders-grid">
                        {stakeholders.map((stakeholder, index) => (
                            <motion.div
                                key={index}
                                className="stakeholder-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="stakeholder-logo-wrapper">
                                    <img src={stakeholder.logo} alt={stakeholder.name} className="stakeholder-logo" />
                                </div>
                                <h3>{stakeholder.name}</h3>
                                <p>{stakeholder.representative}</p>
                                <span className="partnership-tag">{stakeholder.partnership}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Join Our Community</h2>
                        <p>Be part of Ethiopia's premier Electrical and Computer Engineering program</p>
                        <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;