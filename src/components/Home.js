import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FaGraduationCap,
    FaUsers,
    FaBook,
    FaMicrochip,
    FaBolt,
    FaNetworkWired,
    FaLaptopCode,
    FaRobot,
    FaAward,
    FaChartLine,
    FaRocket
} from 'react-icons/fa';
import './Home.css';

// Import your 12 images
import img1 from '../Assets/Images/image1.png';
import img2 from '../Assets/Images/image2.png';
import img3 from '../Assets/Images/image3.png';
import img4 from '../Assets/Images/image4.png';
import img5 from '../Assets/Images/image5.png';
import img6 from '../Assets/Images/image6.png';
import img7 from '../Assets/Images/image7.png';
import img8 from '../Assets/Images/image8.png';
import img9 from '../Assets/Images/image9.png';
import img10 from '../Assets/Images/image10.png';
import img11 from '../Assets/Images/image11.png';
import img12 from '../Assets/Images/image12.png';

const Home = () => {
    const stats = [
        { value: '310+', label: 'ECTS Credits', icon: FaBook, color: '#003366' },
        { value: '5', label: 'Focus Areas', icon: FaMicrochip, color: '#FF6600' },
        { value: '12', label: 'Program Outcomes', icon: FaGraduationCap, color: '#00A6A6' },
        { value: '16', label: 'Weeks Internship', icon: FaUsers, color: '#7FB800' }
    ];

    const focusAreas = [
        {
            title: 'Communication Engineering',
            icon: FaNetworkWired,
            description: 'Design and optimize telecommunication systems, wireless networks, and signal processing',
            color: '#FF6B35'
        },
        {
            title: 'Computer Engineering',
            icon: FaLaptopCode,
            description: 'Develop hardware and software systems, embedded systems, and computer architecture',
            color: '#004E89'
        },
        {
            title: 'Control Engineering',
            icon: FaRobot,
            description: 'Automation, robotics, industrial process control, and intelligent systems',
            color: '#00A6A6'
        },
        {
            title: 'Electrical Power',
            icon: FaBolt,
            description: 'Power generation, transmission, distribution, and renewable energy systems',
            color: '#FFB400'
        },
        {
            title: 'Electronics Engineering',
            icon: FaMicrochip,
            description: 'Microelectronics, VLSI design, and electronic circuit design',
            color: '#7FB800'
        }
    ];

    const carouselImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12];

    return (
        <div className="home">
            {/* Top Banner */}
            <div className="top-banner">
                <div className="banner-content">
                    <FaAward className="banner-icon" />
                    <span>Accredited by HERQA  | Top Engineering Program in Ethiopia</span>
                </div>
            </div>

            {/* Image Carousel Section */}
            <section className="carousel-section">
                <div className="carousel-container">
                    <div className="carousel-wrapper">
                        <div className="carousel-track">
                            {[...carouselImages, ...carouselImages].map((image, index) => (
                                <div key={index} className="carousel-slide">
                                    <img src={image} alt={`ECE Facility ${(index % 12) + 1}`} />
                                    <div className="carousel-caption">
                                        <span>Modern Engineering Facility</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Electrical and Computer Engineering
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Shaping the Future of Technology at the University of Gondar
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hero-buttons"
                    >
                        <Link to="/programs" className="btn btn-primary">Explore Programs</Link>

                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="stat-icon-wrapper" style={{ backgroundColor: stat.color + '10' }}>
                                    <stat.icon className="stat-icon" style={{ color: stat.color }} />
                                </div>
                                <h3 style={{ color: stat.color }}>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="vision-mission">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Foundation</span>
                        <h2 className="section-title">Vision & Mission</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className="grid grid-2">
                        <motion.div
                            className="vision-card"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="card-icon">
                                <FaRocket />
                            </div>
                            <h2>Our Vision</h2>
                            <p>To excel in teaching, research, community services, consultancy, and industry linkage at national and regional levels, producing competent engineers in electrical, electronic, and computer engineering to solve our country's problems and bring about sustainable growth.</p>
                        </motion.div>
                        <motion.div
                            className="mission-card"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="card-icon">
                                <FaChartLine />
                            </div>
                            <h2>Our Mission</h2>
                            <p>To carry out quality education, research, industrial linkage, community services, and other scholarly activities to become a center of excellence in undergraduate and postgraduate programs, raising our national and international standings.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Focus Areas */}
            <section className="focus-areas">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Specializations</span>
                        <h2 className="section-title">Five Specialized Focus Areas</h2>
                        <p className="section-subtitle">Choose your path in the final three semesters</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="focus-grid">
                        {focusAreas.map((area, index) => (
                            <motion.div
                                key={index}
                                className="focus-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="focus-icon-wrapper" style={{ backgroundColor: area.color + '15' }}>
                                    <area.icon className="focus-icon" style={{ color: area.color }} />
                                </div>
                                <h3>{area.title}</h3>
                                <p>{area.description}</p>
                                <Link to={`/programs#${area.title.toLowerCase().replace(/\s+/g, '-')}`} className="learn-more">
                                    Learn More <span>→</span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Shape the Future?</h2>
                        <p>Join our program and become part of Ethiopia's technological transformation</p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>

                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;