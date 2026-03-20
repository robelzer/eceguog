import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaBook,
    FaDownload,
    FaCalendarAlt,
    FaList,
    FaChevronDown,
    FaChevronUp,
    FaGraduationCap,
    FaMicrochip,
    FaNetworkWired,
    FaRobot,
    FaBolt,
    FaClock,
    FaChartLine,
    FaFileAlt,
    FaSearch
} from 'react-icons/fa';
import './Curriculum.css';

const Curriculum = () => {
    const [expandedYear, setExpandedYear] = useState(null);
    const [expandedTrack, setExpandedTrack] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const toggleYear = (year) => {
        setExpandedYear(expandedYear === year ? null : year);
    };

    const toggleTrack = (track) => {
        setExpandedTrack(expandedTrack === track ? null : track);
    };

    const curriculumData = {
        core: {
            title: 'Core Electrical Engineering',
            years: {
                'Year 1': {
                    description: 'Foundation in mathematics, sciences, and introductory engineering concepts',
                    semesters: {
                        'Semester I': [
                            { code: 'FLEn1011', name: 'Communicative English I', credits: 5, category: 'Language' },
                            { code: 'LoCT1011', name: 'Critical Thinking', credits: 5, category: 'Social Science' },
                            { code: 'Math1011', name: 'Mathematics for Natural Sciences', credits: 5, category: 'Mathematics' },
                            { code: 'Phys1011', name: 'General Physics', credits: 5, category: 'Science' },
                            { code: 'GeES1011', name: 'Geography of Ethiopia', credits: 5, category: 'Social Science' },
                            { code: 'Psch1011', name: 'General Psychology', credits: 5, category: 'Social Science' },
                            { code: 'SpSc1011', name: 'Physical Fitness', credits: 'P/F', category: 'Sports' }
                        ],
                        'Semester II': [
                            { code: 'FLEn1012', name: 'Communicative English II', credits: 5, category: 'Language' },
                            { code: 'Anth1012', name: 'Social Anthropology', credits: 3, category: 'Social Science' },
                            { code: 'Math1042', name: 'Applied Mathematics I', credits: 5, category: 'Mathematics' },
                            { code: 'MGMT1012', name: 'Entrepreneurship', credits: 5, category: 'Business' },
                            { code: 'EmTe1012', name: 'Emerging Technologies', credits: 5, category: 'Engineering' },
                            { code: 'MCiE1012', name: 'Moral and Civic Education', credits: 3, category: 'Social Science' },
                            { code: 'ECEg2052', name: 'Computer Programming', credits: 5, category: 'Engineering' },
                            { code: 'Hist1012', name: 'History of Ethiopia', credits: 5, category: 'Social Science' }
                        ]
                    }
                },
                'Year 2': {
                    description: 'Core engineering principles and fundamental electrical engineering concepts',
                    semesters: {
                        'Semester I': [
                            { code: 'ECEg2041', name: 'Fundamentals of Electrical Engineering', credits: 5, category: 'Core' },
                            { code: 'ECEg2043', name: 'Electrical Engineering Lab I', credits: 3, category: 'Lab' },
                            { code: 'MEng2061', name: 'Engineering Drawing', credits: 5, category: 'Engineering' },
                            { code: 'CEng2051', name: 'Engineering Mechanics I (Statics)', credits: 5, category: 'Engineering' },
                            { code: 'Math2061', name: 'Applied Mathematics II', credits: 5, category: 'Mathematics' },
                            { code: 'ECEg2061', name: 'Probability and Random Process', credits: 5, category: 'Mathematics' },
                            { code: 'SNIE1012', name: 'Inclusiveness', credits: 3, category: 'Social Science' }
                        ],
                        'Semester II': [
                            { code: 'Math2062', name: 'Applied Mathematics III', credits: 7, category: 'Mathematics' },
                            { code: 'MEng2052', name: 'Engineering Mechanics II (Dynamics)', credits: 5, category: 'Engineering' },
                            { code: 'ECEg2070', name: 'Applied Electronics I', credits: 5, category: 'Core' },
                            { code: 'ECEg2054', name: 'Applied Modern Physics', credits: 5, category: 'Science' },
                            { code: 'GITr1012', name: 'Global Trend', credits: 3, category: 'Social Science' },
                            { code: 'ECEg2072', name: 'Electrical Engineering Lab II', credits: 3, category: 'Lab' },
                            { code: 'ECEg2042', name: 'Electrical Workshop Practice I', credits: 3, category: 'Workshop' }
                        ]
                    }
                },
                'Year 3': {
                    description: 'Advanced electrical engineering concepts and specialized knowledge',
                    semesters: {
                        'Semester I': [
                            { code: 'ECEg3101', name: 'Object Oriented Programming', credits: 5, category: 'Core' },
                            { code: 'ECEg3061', name: 'Computational Methods', credits: 5, category: 'Mathematics' },
                            { code: 'Econ1011', name: 'Economics', credits: 3, category: 'Business' },
                            { code: 'ECEg3071', name: 'Applied Electronics II', credits: 5, category: 'Core' },
                            { code: 'ECEg3073', name: 'Electrical Engineering Lab III', credits: 3, category: 'Lab' },
                            { code: 'ECEg3051', name: 'Electromagnetic Field', credits: 5, category: 'Core' },
                            { code: 'ECEg3081', name: 'Signals and System Analysis', credits: 5, category: 'Core' }
                        ],
                        'Semester II': [
                            { code: 'ECEg3082', name: 'Network Analysis and Synthesis', credits: 5, category: 'Core' },
                            { code: 'ECEg3102', name: 'Digital Logic Design', credits: 7, category: 'Core' },
                            { code: 'ECEg3092', name: 'Introduction to Electrical Machines', credits: 5, category: 'Core' },
                            { code: 'ECEg3094', name: 'Electrical Engineering Lab IV', credits: 3, category: 'Lab' },
                            { code: 'ECEg3096', name: 'Electrical Workshop Practice II', credits: 3, category: 'Workshop' },
                            { code: 'MEng3052', name: 'Engineering Thermodynamics', credits: 3, category: 'Engineering' },
                            { code: 'ECEg3052', name: 'Electrical Materials and Technology', credits: 5, category: 'Core' }
                        ]
                    }
                },
                'Year 4': {
                    description: 'Advanced specialization preparation and elective courses',
                    semesters: {
                        'Semester I': [
                            { code: 'ECEg4101', name: 'Computer Architecture and Organization', credits: 5, category: 'Core' },
                            { code: 'ECEg4111', name: 'Introduction to Communication Systems', credits: 5, category: 'Core' },
                            { code: 'ECEg4113', name: 'Digital Signal Processing', credits: 5, category: 'Core' },
                            { code: 'ECEg4115', name: 'Introduction to Control Systems', credits: 5, category: 'Core' },
                            { code: 'ECEg4117', name: 'Introduction to Power Systems', credits: 5, category: 'Core' },
                            { code: 'ECEg4119', name: 'Introduction to Instrumentation', credits: 5, category: 'Core' }
                        ]
                    }
                }
            }
        },
        specializations: {
            'Communication Engineering': {
                icon: <FaNetworkWired />,
                color: '#FF6B35',
                description: 'Advanced study in telecommunication systems, wireless networks, and signal processing',
                semesters: {
                    'Year 4 Semester II': [
                        { code: 'ECEg4270', name: 'Research Methods', credits: 3, category: 'Research' },
                        { code: 'ECEg4120', name: 'Communication Systems', credits: 5, category: 'Core' },
                        { code: 'ECEg4180', name: 'Data Communication Networks', credits: 5, category: 'Core' },
                        { code: 'ECEg4154', name: 'Microcomputers and Interfacing', credits: 3, category: 'Core' },
                        { code: 'ECEg4140', name: 'EM Waves and Guide Structures', credits: 5, category: 'Core' },
                        { code: 'ECEg4130', name: 'Wireless and Mobile Communication', credits: 5, category: 'Core' },
                        { code: 'ECEg4142', name: 'Microelectronic Devices and Circuits', credits: 5, category: 'Core' }
                    ],
                    'Year 5 Semester I': [
                        { code: 'ECEg5271', name: 'Industry Internship', credits: 20, category: 'Internship' },
                        { code: 'IEng5402', name: 'Industrial Management', credits: 5, category: 'Management' },
                        { code: 'ECEg5141', name: 'Telecommunication and Switching', credits: 5, category: 'Core' }
                    ],
                    'Year 5 Semester II': [
                        { code: 'ECEg5272', name: 'B.Sc. Project', credits: 12, category: 'Thesis' },
                        { code: 'ECEg5132', name: 'Microwave Devices and Systems', credits: 5, category: 'Core' },
                        { code: 'ECEg5142', name: 'Antennas and Radio Wave Propagation', credits: 7, category: 'Core' },
                        { code: 'ECEg5122', name: 'Optics and Optical Communication', credits: 5, category: 'Core' },
                        { code: 'UEE4152', name: 'University Exit Exam', credits: 'P/F', category: 'Exam' }
                    ]
                }
            },
            'Computer Engineering': {
                icon: <FaMicrochip />,
                color: '#004E89',
                description: 'Hardware and software systems design, embedded systems, and computer architecture',
                semesters: {
                    'Year 4 Semester II': [
                        { code: 'ECEg4154', name: 'Microcomputers and Interfacing', credits: 3, category: 'Core' },
                        { code: 'ECEg4160', name: 'Data Structures', credits: 5, category: 'Core' },
                        { code: 'ECEg4242', name: 'VLSI Design', credits: 5, category: 'Core' },
                        { code: 'ECEg4162', name: 'Database Systems', credits: 5, category: 'Core' },
                        { code: 'ECEg4270', name: 'Research Methods', credits: 3, category: 'Research' },
                        { code: 'ECEg4180', name: 'Data Communication Networks', credits: 5, category: 'Core' },
                        { code: 'ECEg4150', name: 'Embedded Systems', credits: 5, category: 'Core' }
                    ],
                    'Year 5 Semester I': [
                        { code: 'ECEg5271', name: 'Industry Internship', credits: 20, category: 'Internship' },
                        { code: 'ECEg5170', name: 'Operating Systems', credits: 5, category: 'Core' },
                        { code: 'IEng5402', name: 'Industrial Management', credits: 5, category: 'Management' }
                    ],
                    'Year 5 Semester II': [
                        { code: 'ECEg5182', name: 'Computer and Network Security', credits: 3, category: 'Core' },
                        { code: 'ECEg5172', name: 'Algorithms Analysis and Design', credits: 5, category: 'Core' },
                        { code: 'ECEg5272', name: 'B.Sc. Project', credits: 12, category: 'Thesis' },
                        { code: 'ECEg5202', name: 'Introduction to Robotics', credits: 5, category: 'Core' },
                        { code: 'ECEg5174', name: 'Artificial Intelligence', credits: 5, category: 'Core' },
                        { code: 'UEE4152', name: 'University Exit Exam', credits: 'P/F', category: 'Exam' }
                    ]
                }
            }
        }
    };

    const infoCards = [
        { icon: <FaCalendarAlt />, value: '5', label: 'Years Duration', color: '#FF6B35' },
        { icon: <FaBook />, value: '310', label: 'ECTS Credits', color: '#004E89' },
        { icon: <FaGraduationCap />, value: '27', label: 'Modules', color: '#00A6A6' },
        { icon: <FaClock />, value: '16', label: 'Weeks Internship', color: '#FFB400' },
        { icon: <FaChartLine />, value: '5', label: 'Focus Areas', color: '#7FB800' },
        { icon: <FaFileAlt />, value: '1', label: 'B.Sc. Thesis', color: '#FF6B35' }
    ];

    const filterCourses = (courses) => {
        if (!searchTerm) return courses;
        return courses.filter(course =>
            course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.code.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    const renderSemesterTable = (semester, courses) => {
        const filteredCourses = filterCourses(courses);

        return (
            <table className="semester-table">
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Course Name</th>
                        <th>Category</th>
                        <th>ECTS</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCourses.map((course, idx) => (
                        <tr key={idx}>
                            <td className="course-code">{course.code}</td>
                            <td className="course-name">{course.name}</td>
                            <td className="course-category">{course.category}</td>
                            <td className="credits">{course.credits}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    };

    return (
        <div className="curriculum-page">
            {/* Hero Section */}
            <section className="curriculum-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            <FaBook />
                            <span>Academic Excellence</span>
                        </div>
                        <h1>Curriculum Overview</h1>
                        <p>Comprehensive Five-Year Program Structure</p>
                    </motion.div>
                </div>
            </section>

            {/* Info Cards */}
            <section className="curriculum-info">
                <div className="container">
                    <div className="info-cards">
                        {infoCards.map((card, index) => (
                            <motion.div
                                key={index}
                                className="info-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="info-icon-wrapper" style={{ backgroundColor: card.color + '10' }}>
                                    <div className="info-icon" style={{ color: card.color }}>{card.icon}</div>
                                </div>
                                <h3 style={{ color: card.color }}>{card.value}</h3>
                                <p>{card.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Search Bar */}
            <section className="search-section">
                <div className="container">
                    <div className="search-container">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search for courses by name or code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        {searchTerm && (
                            <button className="search-clear" onClick={() => setSearchTerm('')}>
                                Clear
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* Core Curriculum */}
            <section className="core-curriculum">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Foundation Years</span>
                        <h2 className="section-title">Core Electrical Engineering</h2>
                        <p className="section-subtitle">Building a strong foundation in electrical engineering principles</p>
                        <div className="section-divider"></div>
                    </div>

                    {Object.entries(curriculumData.core.years).map(([year, data]) => (
                        <div key={year} className="year-section">
                            <div className="year-header" onClick={() => toggleYear(year)}>
                                <div className="year-header-info">
                                    <h3>{year}</h3>
                                    <p>{data.description}</p>
                                </div>
                                {expandedYear === year ? <FaChevronUp /> : <FaChevronDown />}
                            </div>

                            <AnimatePresence>
                                {expandedYear === year && (
                                    <motion.div
                                        className="year-content"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {Object.entries(data.semesters).map(([semester, courses]) => (
                                            <div key={semester} className="semester">
                                                <h4>{semester}</h4>
                                                {renderSemesterTable(semester, courses)}
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </section>

            {/* Specialization Tracks */}
            <section className="specialization-curriculum">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Specializations</span>
                        <h2 className="section-title">Specialization Tracks</h2>
                        <p className="section-subtitle">Choose your path in the final three semesters</p>
                        <div className="section-divider"></div>
                    </div>

                    {Object.entries(curriculumData.specializations).map(([track, data]) => (
                        <div key={track} className="track-section">
                            <div className="track-header" onClick={() => toggleTrack(track)}>
                                <div className="track-header-info">
                                    <div className="track-icon-wrapper" style={{ backgroundColor: data.color + '15' }}>
                                        <div className="track-icon" style={{ color: data.color }}>{data.icon}</div>
                                    </div>
                                    <div>
                                        <h3>{track}</h3>
                                        <p>{data.description}</p>
                                    </div>
                                </div>
                                {expandedTrack === track ? <FaChevronUp /> : <FaChevronDown />}
                            </div>

                            <AnimatePresence>
                                {expandedTrack === track && (
                                    <motion.div
                                        className="track-content"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {Object.entries(data.semesters).map(([semester, courses]) => (
                                            <div key={semester} className="semester">
                                                <h4>{semester}</h4>
                                                {renderSemesterTable(semester, courses)}
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </section>

            {/* Download Section */}
            <section className="download-section">
                <div className="container">
                    <div className="download-content">
                        <FaDownload className="download-icon" />
                        <h2>Download Full Curriculum</h2>
                        <p>Get the complete curriculum document with detailed course descriptions</p>
                        <button className="btn btn-primary">Download PDF</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Curriculum;