import React from 'react';
import { motion } from 'framer-motion';
import {
    FaFlask,
    FaBook,
    FaUsers,
    FaMicroscope,
    FaLeaf,
    FaIndustry,
    FaNetworkWired,
    FaBolt,
    FaRobot,
    FaMicrochip,
    FaChartLine,
    FaAward,
    FaHandshake,
    FaNewspaper,
    FaRocket
} from 'react-icons/fa';
import './Research.css';

const Research = () => {
    const researchThemes = [
        {
            icon: FaNetworkWired,
            title: 'Communication Systems',
            description: 'Advanced research in wireless communication, signal processing, and network optimization',
            projects: ['5G/6G Networks', 'IoT Communication', 'Optical Fiber Systems', 'Satellite Communications'],
            color: '#FF6B35'
        },
        {
            icon: FaBolt,
            title: 'Power Systems',
            description: 'Smart grid technology, renewable energy integration, and power system protection',
            projects: ['Smart Microgrids', 'Solar PV Optimization', 'Power System Stability', 'Energy Storage'],
            color: '#004E89'
        },
        {
            icon: FaRobot,
            title: 'Control Systems',
            description: 'Industrial automation, robotics, and intelligent control algorithms',
            projects: ['Industrial Process Control', 'Robotic Systems', 'Adaptive Control', 'Autonomous Systems'],
            color: '#00A6A6'
        },
        {
            icon: FaMicrochip,
            title: 'Computer Engineering',
            description: 'Embedded systems, computer architecture, and hardware-software co-design',
            projects: ['Embedded AI', 'FPGA Design', 'Computer Vision', 'Edge Computing'],
            color: '#FFB400'
        },
        {
            icon: FaMicroscope,
            title: 'Electronics Engineering',
            description: 'VLSI design, microelectronics, and electronic device modeling',
            projects: ['VLSI Circuits', 'Semiconductor Devices', 'PCB Design', 'MEMS Technology'],
            color: '#7FB800'
        }
    ];

    const communityProjects = [
        {
            title: 'Sustainable Green Energy for Classrooms',
            description: 'Solar PV installation project providing clean energy for educational facilities across Gondar region',
            icon: FaLeaf,
            impact: 'Reduced carbon footprint by 40%, hands-on training for 200+ students',
            stats: '5 Schools, 100kW Installed'
        },
        {
            title: 'Street Lighting Quality Assessment',
            description: 'Technical evaluation and quality testing of street lighting systems for Gondar City Administration',
            icon: FaIndustry,
            impact: 'Improved urban infrastructure for 50,000+ residents',
            stats: '1000+ Lights Tested'
        },
        {
            title: 'Rural Electrification Initiative',
            description: 'Design and implementation of off-grid solar solutions for remote rural communities',
            icon: FaLeaf,
            impact: 'Energy access for 500+ households, student practical training program',
            stats: '15 Villages, 200+ Students'
        },
        {
            title: 'Smart Agriculture Project',
            description: 'IoT-based solutions for precision farming and water management',
            icon: FaLeaf,
            impact: 'Improved crop yield by 30% for participating farmers',
            stats: '50 Farms, 100+ Farmers Trained'
        }
    ];

    const publications = [
        { year: '2024', title: 'Machine Learning for Smart Grid Optimization', journal: 'IEEE Transactions on Power Systems', authors: 'Dr. Abdurrahman, A. Belay, T. Yenealem', citations: 24 },
        { year: '2024', title: '6G Network Performance Analysis', journal: 'International Journal of Communication', authors: 'Dr. Fekadu M., Research Team', citations: 18 },
        { year: '2023', title: 'Renewable Energy Integration Challenges in Ethiopia', journal: 'Energy Systems Journal', authors: 'Power Systems Research Group', citations: 32 },
        { year: '2023', title: 'Embedded AI for Industrial Control Systems', journal: 'Embedded Systems Conference', authors: 'Computer Engineering Lab', citations: 15 },
        { year: '2023', title: 'Advanced Control Strategies for Robotic Systems', journal: 'IEEE Robotics & Automation', authors: 'Control Engineering Group', citations: 28 },
        { year: '2022', title: 'VLSI Design Optimization for Low-Power Applications', journal: 'Microelectronics Journal', authors: 'Electronics Research Team', citations: 42 }
    ];

    const stats = [
        { icon: <FaFlask />, number: '12', label: 'Research Themes', color: '#FF6B35' },
        { icon: <FaBook />, number: '75+', label: 'Publications', color: '#004E89' },
        { icon: <FaHandshake />, number: '15+', label: 'Industry Partners', color: '#00A6A6' },
        { icon: <FaUsers />, number: '0', label: 'Active Grants', color: '#FFB400' },
        { icon: <FaAward />, number: '0', label: 'Mega Projects', color: '#7FB800' },
        { icon: <FaRocket />, number: '0', label: 'Patents Filed', color: '#FF6B35' }
    ];

    return (
        <div className="research-page">
            {/* Hero Section */}
            <section className="research-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">

                            <span>Innovation Hub</span>
                        </div>
                        <h1>Research & Community Engagement</h1>
                        <p>Advancing Knowledge, Serving Communities, Shaping the Future</p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="research-stats">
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
                                <div className="stat-icon-wrapper" style={{ backgroundColor: stat.color + '20' }}>
                                    <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
                                </div>
                                <h3 style={{ color: stat.color }}>{stat.number}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Research Themes Section */}
            <section className="research-themes">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Research Excellence</span>
                        <h2 className="section-title">Research Focus Areas</h2>
                        <p className="section-subtitle">12 Thematic Research Priorities Aligned with National Development Goals</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="themes-grid">
                        {researchThemes.map((theme, index) => (
                            <motion.div
                                key={index}
                                className="theme-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="theme-icon-wrapper" style={{ backgroundColor: theme.color + '10' }}>
                                    <theme.icon className="theme-icon" style={{ color: theme.color }} />
                                </div>
                                <h3>{theme.title}</h3>
                                <p>{theme.description}</p>
                                <div className="projects">
                                    <h4>Current Projects</h4>
                                    <ul>
                                        {theme.projects.map((project, idx) => (
                                            <li key={idx}>{project}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Community Engagement Section */}
            <section className="community-engagement">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag light">Impact & Outreach</span>
                        <h2 className="section-title light">Community Engagement</h2>
                        <p className="section-subtitle light">Transforming Research into Real-World Solutions</p>
                        <div className="section-divider light"></div>
                    </div>
                    <div className="projects-grid">
                        {communityProjects.map((project, index) => (
                            <motion.div
                                key={index}
                                className="project-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="project-icon-wrapper">
                                    <project.icon className="project-icon" />
                                </div>
                                <h3>{project.title}</h3>
                                <p className="description">{project.description}</p>
                                <div className="project-impact">
                                    <div className="impact-badge">
                                        <FaChartLine />
                                        <span>{project.impact}</span>
                                    </div>
                                    <div className="impact-stats">
                                        <span>{project.stats}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Publications Section */}
            <section className="publications">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Knowledge Dissemination</span>
                        <h2 className="section-title">Recent Publications</h2>
                        <p className="section-subtitle">High-Impact Research Outputs</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="publications-list">
                        {publications.map((pub, index) => (
                            <motion.div
                                key={index}
                                className="publication-item"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ x: 5 }}
                            >
                                <div className="publication-year">
                                    <span>{pub.year}</span>
                                </div>
                                <div className="publication-content">
                                    <h3>{pub.title}</h3>
                                    <p className="journal">{pub.journal}</p>
                                    <p className="authors">{pub.authors}</p>
                                </div>
                                <div className="publication-citations">
                                    <span>{pub.citations}</span>
                                    <p>Citations</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Collaboration CTA */}
            <section className="collaboration-section">
                <div className="container">
                    <motion.div
                        className="collaboration-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2>Partner With Us</h2>
                        <p>Join our research ecosystem and contribute to Ethiopia's technological advancement</p>
                        <div className="collaboration-buttons">
                            <button className="btn btn-primary">Collaborate With Us</button>
                            <button className="btn btn-outline">View Research Opportunities</button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Research;