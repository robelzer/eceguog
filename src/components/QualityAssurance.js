import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaChartLine, FaUsers, FaClipboardCheck, FaAward, FaCogs } from 'react-icons/fa';
import './QualityAssurance.css';

const QualityAssurance = () => {
    const standards = [
        {
            title: 'Program Outcomes',
            items: [
                '12 Program Learning Outcomes (PLOs)',
                'Aligned with Washington Accord',
                'Mapped to Engineering Graduate Attributes',
                'Regular review every 5 years'
            ]
        },
        {
            title: 'Accreditation',
            items: [
                'Approved by University Senate',
                'HERQA Compliant',
                'National Qualifications Framework Level 6',
                'International Standards Alignment'
            ]
        },
        {
            title: 'Continuous Improvement',
            items: [
                'Annual Program Review',
                'Stakeholder Feedback Integration',
                'Exit Examination (100% pass rate)',
                'Curriculum Revision Cycle'
            ]
        }
    ];

    const indicators = [
        { icon: FaCheckCircle, value: '100%', label: 'Exit Exam Pass Rate', color: '#28a745' },
        { icon: FaChartLine, value: '9', label: 'Curriculum Revisions', color: '#ff6600' },
        { icon: FaUsers, value: '74', label: 'Qualified Staff', color: '#003366' },
        { icon: FaAward, value: '12', label: 'Program Outcomes', color: '#4CAF50' }
    ];

    const feedback = [
        { source: 'Ethio Telecom', feedback: 'Good communication skills, need more practical networking', action: 'Enhanced lab sessions' },
        { source: 'EEU', feedback: 'Excellent technical skills, strong work ethic', action: 'Continued emphasis on practical training' },
        { source: 'Dashen Brewery', feedback: 'Good problem-solving skills, need more industry exposure', action: 'Strengthened internship program' }
    ];

    return (
        <div className="qa-page">
            <section className="qa-hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Quality Assurance
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Commitment to Excellence and Continuous Improvement
                    </motion.p>
                </div>
            </section>

            <section className="indicators-section">
                <div className="container">
                    <div className="indicators-grid">
                        {indicators.map((indicator, index) => (
                            <motion.div
                                key={index}
                                className="indicator-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <indicator.icon className="indicator-icon" style={{ color: indicator.color }} />
                                <h3 style={{ color: indicator.color }}>{indicator.value}</h3>
                                <p>{indicator.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="standards-section">
                <div className="container">
                    <h2 className="section-title">Quality Standards</h2>
                    <div className="standards-grid">
                        {standards.map((standard, index) => (
                            <motion.div
                                key={index}
                                className="standard-card"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <h3>{standard.title}</h3>
                                <ul>
                                    {standard.items.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="feedback-section">
                <div className="container">
                    <h2 className="section-title">Stakeholder Feedback</h2>
                    <div className="feedback-grid">
                        {feedback.map((item, index) => (
                            <motion.div
                                key={index}
                                className="feedback-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <h3>{item.source}</h3>
                                <p className="feedback-text">"{item.feedback}"</p>
                                <p className="action"><strong>Action Taken:</strong> {item.action}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="committees-section">
                <div className="container">
                    <h2 className="section-title">QA Committees</h2>
                    <div className="committees-grid">
                        <div className="committee-card">
                            <FaCogs className="committee-icon" />
                            <h3>Department Unit Council (DUC)</h3>
                            <p>Oversees curriculum, assessment, and program quality</p>
                            <ul>
                                <li>8 Members including Department Head</li>
                                <li>Stream Chairs representation</li>
                                <li>Student representative</li>
                            </ul>
                        </div>
                        <div className="committee-card">
                            <FaClipboardCheck className="committee-icon" />
                            <h3>Program Monitoring & Review Committee</h3>
                            <p>Continuous program evaluation and improvement</p>
                            <ul>
                                <li>Regular semester reviews</li>
                                <li>Exit exam analysis</li>
                                <li>Stakeholder feedback integration</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="exit-exam-section">
                <div className="container">
                    <div className="exit-exam-content">
                        <h2>Exit Examination</h2>
                        <p>National competency assessment for graduating students</p>
                        <div className="exit-stats">
                            <div className="stat">
                                <h3>100%</h3>
                                <p>Pass Rate</p>
                            </div>
                            <div className="stat">
                                <h3>97.7%</h3>
                                <p>Average Score</p>
                            </div>
                            <div className="stat">
                                <h3>4</h3>
                                <p>Streams Assessed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default QualityAssurance;