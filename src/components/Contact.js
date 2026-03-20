import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaClock,
    FaPaperPlane,
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
    FaYoutube,
    FaTelegram,
    FaRegEnvelope,
    FaPhoneAlt
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate form submission
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setSubmitted(true);
            setLoading(false);
            setTimeout(() => setSubmitted(false), 5000);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1000);
    };

    const contactInfo = [
        {
            icon: FaMapMarkerAlt,
            title: 'Visit Us',
            details: 'Institute of Technology, University of Gondar, Ethiopia',
            color: '#FF6B35'
        },
        {
            icon: FaPhoneAlt,
            title: 'Call Us',
            details: '+251-920-223873',
            color: '#004E89'
        },
        {
            icon: FaRegEnvelope,
            title: 'Email Us',
            details: 'elecuog22@gmail.com',
            color: '#00A6A6'
        },
        {
            icon: FaClock,
            title: 'Office Hours',
            details: 'Mon - Fri: 8:30 AM - 5:00 PM',
            color: '#FFB400'
        }
    ];

    const socialLinks = [
        { icon: <FaFacebookF />, url: 'https://web.facebook.com/roba.zerihun5mom/', label: 'Facebook', color: '#1877F2' },
        { icon: <FaTwitter />, url: 'https://x.com/robelzerihun4', label: 'Twitter', color: '#1DA1F2' },
        { icon: <FaLinkedinIn />, url: 'https://www.linkedin.com/in/robel-zerihun-siyum-730aa7240/', label: 'LinkedIn', color: '#0A66C2' },
        { icon: <FaYoutube />, url: 'https://youtube.com', label: 'YouTube', color: '#FF0000' },
        { icon: <FaTelegram />, url: 'https://t.me/ethio121', label: 'Telegram', color: '#26A5E4' }
    ];

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            <span>Get in Touch</span>
                        </div>
                        <h1>Contact Us</h1>
                        <p>We're here to help and answer any questions you might have</p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="contact-info-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Reach Out</span>
                        <h2 className="section-title">Get in Touch</h2>
                        <p className="section-subtitle">We'd love to hear from you. Here's how you can reach us.</p>
                        <div className="section-divider"></div>
                    </div>
                    <div className="info-grid">
                        {contactInfo.map((item, index) => (
                            <motion.div
                                key={index}
                                className="info-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="info-icon-wrapper" style={{ backgroundColor: item.color + '10' }}>
                                    <item.icon className="info-icon" style={{ color: item.color }} />
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.details}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form and Map Section */}
            <section className="contact-main-section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Form */}
                        <motion.div
                            className="form-container"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2>Send Us a Message</h2>
                            <p>Fill out the form below and we'll get back to you as soon as possible.</p>

                            {submitted && (
                                <div className="success-message">
                                    <FaPaperPlane />
                                    <span>Thank you for your message! We'll get back to you soon.</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Full Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="Enter your full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="What is this regarding?"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        placeholder="Write your message here..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="submit-btn" disabled={loading}>
                                    {loading ? (
                                        <span className="loading-spinner"></span>
                                    ) : (
                                        <>
                                            <FaPaperPlane /> Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>

                        {/* Map Section */}
                        <motion.div
                            className="map-container"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="map-header">
                                <h3>Find Us Here</h3>
                                <p>Department of Electrical and Computer Engineering,Institute of Technology, University of Gondar</p>
                            </div>
                            <div className="map-wrapper">
                                <iframe
                                    title="University of Gondar Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31226.41654330236!2d37.454444!3d12.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1641e2b2b3b3b3b3%3A0x3b3b3b3b3b3b3b3b!2sUniversity%20of%20Gondar!5e0!3m2!1sen!2set!4v1620000000000!5m2!1sen!2set"
                                    width="100%"
                                    height="350"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                ></iframe>
                            </div>
                            <div className="map-address">
                                <FaMapMarkerAlt />
                                <span>Institute of Technology, University of Gondar, Ethiopia</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Social Connect Section */}
            <section className="social-section">
                <div className="container">
                    <div className="social-content">
                        <h3>Connect With Us</h3>
                        <p>Follow us on social media for the latest updates and news</p>
                        <div className="social-links">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    style={{ backgroundColor: social.color }}
                                    whileHover={{ scale: 1.1, y: -3 }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;