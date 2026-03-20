import React from 'react';
import { motion } from 'framer-motion';
import { FaBook, FaLaptop, FaUsers, FaHandsHelping, FaHeartbeat, FaBriefcase } from 'react-icons/fa';
import './StudentResources.css';

const StudentResources = () => {
    const resources = [
        {
            category: 'Academic Support',
            icon: FaBook,
            items: [
                'Academic Advising - Each student assigned a faculty advisor',
                'Tutorial Sessions for challenging courses',
                'Digital Library with 24/7 access',
                'Computer Laboratories with modern software',
                'Workshops and Laboratories for hands-on training'
            ]
        },
        {
            category: 'Career Development',
            icon: FaBriefcase,
            items: [
                'Industry Internship Program (16 weeks)',
                'Career Counseling and Guidance',
                'Job Placement Assistance',
                'Entrepreneurship Training',
                'Industry Linkages with EEP, Ethio Telecom, Dashen Brewery'
            ]
        },
        {
            category: 'Student Support Services',
            icon: FaHandsHelping,
            items: [
                'Counseling and Guidance Unit',
                'Financial Support for eligible students',
                'Health Services at campus clinic',
                'Accommodation and Cafeteria Services',
                'Support for students with disabilities'
            ]
        },
        {
            category: 'Extracurricular Activities',
            icon: FaUsers,
            items: [
                'Student Clubs and Associations',
                'Sports and Recreational Facilities',
                'Annual Research Conference',
                'Industry Visits and Field Trips',
                'Community Service Projects'
            ]
        },
        {
            category: 'Health and Wellness',
            icon: FaHeartbeat,
            items: [
                'On-campus Medical Clinic',
                'Counseling Services',
                'Stress Management Programs',
                'Referral to UoG Specialized Hospital',
                'Health Education Programs'
            ]
        },
        {
            category: 'Technology Resources',
            icon: FaLaptop,
            items: [
                '6 Computer Labs with internet',
                'Software: MATLAB, Multisim, PLC, Python',
                'Smart Classrooms with projectors',
                'Online Learning Management System',
                'WiFi Campus-wide Access'
            ]
        }
    ];

    const facilities = [
        { name: 'Classrooms', count: '11', capacity: '40-50 each' },
        { name: 'Lecture Halls', count: '1', capacity: '150-200' },
        { name: 'Workshops', count: '2', capacity: '30 each' },
        { name: 'Laboratories', count: '12', capacity: '30 each' },
        { name: 'Computer Labs', count: '6', capacity: '30 each' },
        { name: 'Library', count: '1', capacity: '3000' }
    ];

    return (
        <div className="resources-page">
            <section className="resources-hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Student Resources
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Comprehensive Support for Your Academic Journey
                    </motion.p>
                </div>
            </section>

            <section className="facilities-section">
                <div className="container">
                    <h2 className="section-title">Campus Facilities</h2>
                    <div className="facilities-grid">
                        {facilities.map((facility, index) => (
                            <motion.div
                                key={index}
                                className="facility-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <h3>{facility.name}</h3>
                                <p className="count">{facility.count}</p>
                                <p className="capacity">Capacity: {facility.capacity}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="resources-grid-section">
                <div className="container">
                    <h2 className="section-title">Support Services</h2>
                    <div className="resources-grid">
                        {resources.map((resource, index) => (
                            <motion.div
                                key={index}
                                className="resource-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <resource.icon className="resource-icon" />
                                <h3>{resource.category}</h3>
                                <ul>
                                    {resource.items.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="important-links">
                <div className="container">
                    <h2 className="section-title">Important Links</h2>
                    <div className="links-grid">
                        <a href="https://library.uog.edu.et" target="_blank" rel="noopener noreferrer" className="link-card">
                            <FaBook />
                            <span>Digital Library</span>
                        </a>
                        <a href="https://alumni.uog.edu.et" target="_blank" rel="noopener noreferrer" className="link-card">
                            <FaUsers />
                            <span>Alumni Portal</span>
                        </a>
                        <a href="https://t.me/UofGondar" target="_blank" rel="noopener noreferrer" className="link-card">
                            <FaUsers />
                            <span>Telegram Channel</span>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StudentResources;