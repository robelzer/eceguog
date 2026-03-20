import React from 'react';
import { motion } from 'framer-motion';
import {
    FaMicrochip,
    FaNetworkWired,
    FaRobot,
    FaBolt,
    FaMicrochip as FaElectronics,
    FaGraduationCap,
    FaClock,
    FaBook,
    FaBriefcase,
    FaChartLine,
    FaRocket
} from 'react-icons/fa';
import './Programs.css';

const Programs = () => {
    const programs = [
        {
            id: 'communication',
            title: 'Communication Engineering',
            icon: FaNetworkWired,
            description: 'Design and optimize telecommunication systems, wireless networks, and advanced signal processing solutions for the digital age.',
            color: '#FF6B35',
            courses: [
                'Communication Systems',
                'Wireless and Mobile Communication',
                'Antennas and Radio Wave Propagation',
                'Optics and Optical Communication',
                'Microwave Devices and Systems',
                'Data Communication Networks'
            ],
            careerPaths: [
                'Telecom Engineer',
                'Network Specialist',
                'RF Engineer',
                'Signal Processing Engineer',
                '5G/6G Researcher'
            ],
            duration: '5 Years',
            credits: '310 ECTS'
        },
        {
            id: 'computer',
            title: 'Computer Engineering',
            icon: FaMicrochip,
            description: 'Master the art of designing hardware and software systems, embedded solutions, and cutting-edge computer architecture.',
            color: '#004E89',
            courses: [
                'Computer Architecture',
                'Embedded Systems',
                'Operating Systems',
                'Algorithm Analysis',
                'Data Structures',
                'Computer Networks'
            ],
            careerPaths: [
                'Hardware Engineer',
                'Software Developer',
                'System Architect',
                'Embedded Systems Engineer',
                'AI Hardware Specialist'
            ],
            duration: '5 Years',
            credits: '310 ECTS'
        },
        {
            id: 'control',
            title: 'Control Engineering',
            icon: FaRobot,
            description: 'Explore automation, robotics, industrial process control, and intelligent systems that power modern industry.',
            color: '#00A6A6',
            courses: [
                'Modern Control Systems',
                'Digital Control',
                'Industrial Automation',
                'Robotics',
                'Instrumentation',
                'Process Control'
            ],
            careerPaths: [
                'Control Systems Engineer',
                'Automation Engineer',
                'Robotics Engineer',
                'Instrumentation Specialist',
                'Industrial AI Engineer'
            ],
            duration: '5 Years',
            credits: '310 ECTS'
        },
        {
            id: 'power',
            title: 'Electrical Power Engineering',
            icon: FaBolt,
            description: 'Drive the future of energy with expertise in power generation, transmission, distribution, and renewable energy systems.',
            color: '#FFB400',
            courses: [
                'Power Systems',
                'Power System Protection',
                'Electrical Machines',
                'Power Electronics',
                'Renewable Energy',
                'Rural Electrification'
            ],
            careerPaths: [
                'Power Engineer',
                'Grid Operations Engineer',
                'Renewable Energy Specialist',
                'Protection Engineer',
                'Smart Grid Expert'
            ],
            duration: '5 Years',
            credits: '310 ECTS'
        },
        {
            id: 'electronics',
            title: 'Electronics Engineering',
            icon: FaElectronics,
            description: 'Innovate in microelectronics, VLSI design, and analog/digital circuit design for next-generation electronic devices.',
            color: '#7FB800',
            courses: [
                'VLSI Design',
                'Analog System Design',
                'Digital System Design',
                'Microelectronic Devices',
                'Integrated Circuit Technology',
                'PCB Design'
            ],
            careerPaths: [
                'Electronics Design Engineer',
                'VLSI Engineer',
                'IC Design Engineer',
                'Hardware Designer',
                'Semiconductor Specialist'
            ],
            duration: '5 Years',
            credits: '310 ECTS'
        }
    ];

    const overallStats = [
        { icon: <FaGraduationCap />, value: '5', label: 'Years Duration', color: '#FF6B35' },
        { icon: <FaBook />, value: '310', label: 'ECTS Credits', color: '#004E89' },
        { icon: <FaMicrochip />, value: '5', label: 'Focus Areas', color: '#00A6A6' },
        { icon: <FaClock />, value: '16', label: 'Weeks Internship', color: '#FFB400' },
        { icon: <FaBriefcase />, value: '100%', label: 'Employment Rate', color: '#7FB800' },
        { icon: <FaChartLine />, value: '20+', label: 'Industry Partners', color: '#FF6B35' }
    ];

    return (
        <div className="programs-page">
            {/* Hero Section */}
            <section className="programs-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            <FaRocket />
                            <span>World-Class Education</span>
                        </div>
                        <h1>Academic Programs</h1>
                        <p>Five Specialized Focus Areas in Electrical and Computer Engineering</p>
                    </motion.div>
                </div>
            </section>

            {/* Overview Stats Section */}
            <section className="overview-stats">
                <div className="container">
                    <div className="stats-grid">
                        {overallStats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="stat-icon-wrapper" style={{ backgroundColor: stat.color + '10' }}>
                                    <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
                                </div>
                                <h3 style={{ color: stat.color }}>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Program Structure Overview */}
            <section className="program-structure">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Curriculum Design</span>
                        <h2 className="section-title">Program Structure</h2>
                        <p className="section-subtitle">A comprehensive five-year journey from foundation to specialization</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="structure-content">
                        <div className="structure-timeline">
                            <div className="timeline-phase">
                                <div className="phase-number">01</div>
                                <h3>Foundation Years (1-2)</h3>
                                <p>Mathematics, Physics, Basic Engineering, and Core Electrical Engineering courses</p>
                            </div>
                            <div className="timeline-phase">
                                <div className="phase-number">02</div>
                                <h3>Core Engineering (3-4)</h3>
                                <p>Advanced electrical engineering, specialization foundation, and laboratory work</p>
                            </div>
                            <div className="timeline-phase">
                                <div className="phase-number">03</div>
                                <h3>Specialization (4-5)</h3>
                                <p>Focus area selection, advanced courses, and industry internship</p>
                            </div>
                            <div className="timeline-phase">
                                <div className="phase-number">04</div>
                                <h3>Capstone & Thesis</h3>
                                <p>B.Sc. thesis project, research, and professional development</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Focus Areas Detail */}
            <section className="focus-areas-detail">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Specializations</span>
                        <h2 className="section-title">Five Specialized Focus Areas</h2>
                        <p className="section-subtitle">Choose your path in the final three semesters</p>
                        <div className="section-divider"></div>
                    </div>

                    {programs.map((program, index) => (
                        <motion.div
                            key={program.id}
                            id={program.id}
                            className="program-card"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <div className="program-header">
                                <div className="program-icon-wrapper" style={{ backgroundColor: program.color + '10' }}>
                                    <program.icon className="program-icon" style={{ color: program.color }} />
                                </div>
                                <div className="program-title">
                                    <h2>{program.title}</h2>
                                    <div className="program-meta">
                                        <span><FaClock /> {program.duration}</span>
                                        <span><FaBook /> {program.credits}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="program-description">{program.description}</p>

                            <div className="program-details">
                                <div className="courses">
                                    <h3>
                                        <FaBook />
                                        Core Courses
                                    </h3>
                                    <ul>
                                        {program.courses.map((course, idx) => (
                                            <li key={idx}>{course}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="career-paths">
                                    <h3>
                                        <FaBriefcase />
                                        Career Opportunities
                                    </h3>
                                    <ul>
                                        {program.careerPaths.map((path, idx) => (
                                            <li key={idx}>{path}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="program-footer">
                                <button className="learn-more-btn">Learn More</button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="programs-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Begin Your Journey?</h2>
                        <p>Join our program and become part of Ethiopia's next generation of engineering leaders</p>
                        <div className="cta-buttons">
                            <button className="btn btn-primary">Apply Now</button>
                            <button className="btn btn-outline">Download Brochure</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Programs;