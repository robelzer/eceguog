import React from 'react';
import { motion } from 'framer-motion';
import {
    FaCheckCircle,
    FaFileAlt,
    FaGraduationCap,
    FaClipboardList,
    FaUserGraduate,
    FaChartLine,
    FaCalendarAlt,
    FaUsers,
    FaBook,
    FaRocket,
    FaArrowRight,
    FaAward,
    FaGlobe
} from 'react-icons/fa';
import './Admissions.css';

const Admissions = () => {
    const requirements = [
        {
            title: 'Educational Background',
            icon: <FaBook />,
            color: '#FF6B35',
            items: [
                'Successful completion of secondary education',
                'Minimum cutoff point set by MoE',
                'High scores in Physics and Mathematics',
                'Equivalent foreign qualifications accepted'
            ]
        },
        {
            title: 'TVET Graduates',
            icon: <FaGraduationCap />,
            color: '#004E89',
            items: [
                'Level 4 graduates from TVET institutions',
                'COC certification in related fields',
                'Admission based on competitive grades'
            ]
        },
        {
            title: 'Junior Staff Admission',
            icon: <FaUsers />,
            color: '#00A6A6',
            items: [
                'Minimum 2 years university service',
                'Meet program admission requirements',
                'Letter of recommendation from Department Head',
                'Sign service undertaking after graduation'
            ]
        },
        {
            title: 'International Students',
            icon: <FaGlobe />,
            color: '#FFB400',
            items: [
                'Equivalent qualifications to ESLCE',
                'English proficiency certification',
                'Valid student visa',
                'International student support services'
            ]
        }
    ];

    const focusAreaRequirements = [
        { area: 'Communication Engineering', prerequisite: 'Introduction to Communication Systems', icon: '📡', color: '#FF6B35' },
        { area: 'Computer Engineering', prerequisite: 'Computer Architecture and Organization, Computer Programming', icon: '💻', color: '#004E89' },
        { area: 'Control Engineering', prerequisite: 'Introduction to Control Systems', icon: '🤖', color: '#00A6A6' },
        { area: 'Electronics Engineering', prerequisite: 'Digital Logic Design', icon: '🔌', color: '#FFB400' },
        { area: 'Electrical Power Engineering', prerequisite: 'Introduction to Power Systems', icon: '⚡', color: '#7FB800' }
    ];

    const steps = [
        { icon: FaClipboardList, title: 'Apply Online', description: 'Submit application through MoE or University portal', color: '#FF6B35' },
        { icon: FaFileAlt, title: 'Submit Documents', description: 'Upload required academic documents and certificates', color: '#004E89' },
        { icon: FaCheckCircle, title: 'Selection', description: 'Merit-based selection with 20% reserved for females', color: '#00A6A6' },
        { icon: FaGraduationCap, title: 'Enrollment', description: 'Complete registration and begin your journey', color: '#FFB400' }
    ];

    const keyDates = [
        { date: 'September 15', event: 'Application Portal Opens', status: 'upcoming' },
        { date: 'October 30', event: 'Application Deadline', status: 'upcoming' },
        { date: 'November 15', event: 'Entrance Exam', status: 'upcoming' },
        { date: 'December 10', event: 'Merit List Announcement', status: 'upcoming' },
        { date: 'January 15', event: 'Registration Begins', status: 'upcoming' }
    ];

    const stats = [
        { value: '20%', label: 'Reserved for Female Applicants', color: '#FF6B35' },
        { value: '500+', label: 'Active Students', color: '#004E89' },
        { value: '100%', label: 'Exit Exam Pass Rate', color: '#00A6A6' },
        { value: '90%', label: 'Employment Rate', color: '#FFB400' }
    ];

    return (
        <div className="admissions-page">
            {/* Hero Section */}
            <section className="admissions-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            <FaUserGraduate />
                            <span>Join Us</span>
                        </div>
                        <h1>Admissions</h1>
                        <p>Join the Next Generation of Electrical and Computer Engineers</p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="admissions-stats">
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
                                    <FaChartLine className="stat-icon" style={{ color: stat.color }} />
                                </div>
                                <h3 style={{ color: stat.color }}>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Dates Section */}
            <section className="key-dates-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Important Dates</span>
                        <h2 className="section-title">Application Timeline</h2>
                        <p className="section-subtitle">Plan your application process accordingly</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="dates-grid">
                        {keyDates.map((item, index) => (
                            <motion.div
                                key={index}
                                className="date-card"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="date-icon">
                                    <FaCalendarAlt />
                                </div>
                                <div className="date-content">
                                    <span className="date">{item.date}</span>
                                    <span className="event">{item.event}</span>
                                    <span className={`status ${item.status}`}>{item.status}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Admission Steps */}
            <section className="steps-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">How to Apply</span>
                        <h2 className="section-title">Admission Process</h2>
                        <p className="section-subtitle">Follow these steps to join our program</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                className="step-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="step-number">0{index + 1}</div>
                                <div className="step-icon-wrapper" style={{ backgroundColor: step.color + '10' }}>
                                    <step.icon className="step-icon" style={{ color: step.color }} />
                                </div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Requirements Section */}
            <section className="requirements-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Eligibility</span>
                        <h2 className="section-title">Admission Requirements</h2>
                        <p className="section-subtitle">What you need to qualify for admission</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="requirements-grid">
                        {requirements.map((req, index) => (
                            <motion.div
                                key={index}
                                className="requirement-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="requirement-header" style={{ borderBottomColor: req.color }}>
                                    <div className="requirement-icon-wrapper" style={{ backgroundColor: req.color + '10' }}>
                                        <div className="requirement-icon" style={{ color: req.color }}>{req.icon}</div>
                                    </div>
                                    <h3 style={{ color: req.color }}>{req.title}</h3>
                                </div>
                                <ul>
                                    {req.items.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Focus Area Prerequisites */}
            <section className="focus-area-requirements">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Specialization</span>
                        <h2 className="section-title">Focus Area Prerequisites</h2>
                        <p className="section-subtitle">Choose your path after the fourth year</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="focus-grid">
                        {focusAreaRequirements.map((item, index) => (
                            <motion.div
                                key={index}
                                className="focus-requirement-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="focus-icon" style={{ backgroundColor: item.color + '15' }}>
                                    <span>{item.icon}</span>
                                </div>
                                <h3 style={{ color: item.color }}>{item.area}</h3>
                                <div className="prerequisite-info">
                                    <FaBook className="prerequisite-icon" />
                                    <p><strong>Prerequisite:</strong> {item.prerequisite}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Important Notes */}
            <section className="important-notes">
                <div className="container">
                    <div className="notes-content">
                        <div className="notes-header">
                            <FaAward className="notes-icon" />
                            <h2>Important Information</h2>
                        </div>
                        <div className="notes-grid">
                            <div className="note-item">
                                <FaUsers />
                                <span>20% of total places reserved for female applicants</span>
                            </div>
                            <div className="note-item">
                                <FaGraduationCap />
                                <span>Admission to focus areas based on academic performance and interest</span>
                            </div>
                            <div className="note-item">
                                <FaChartLine />
                                <span>Minimum CGPA of 2.00 required for graduation</span>
                            </div>
                            <div className="note-item">
                                <FaBook />
                                <span>No "F" grade permitted in any course</span>
                            </div>
                            <div className="note-item">
                                <FaCalendarAlt />
                                <span>Industry internship of 16 weeks mandatory</span>
                            </div>
                            <div className="note-item">
                                <FaRocket />
                                <span>B.Sc. thesis required for graduation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="apply-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Begin Your Journey?</h2>
                        <p>Take the first step toward becoming a future-ready engineer</p>
                        <div className="cta-buttons">
                            <button className="btn btn-primary">Apply Now <FaArrowRight /></button>
                            <button className="btn btn-outline">Download Brochure</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Admissions;