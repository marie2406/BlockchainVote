import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuestionCircle, faEnvelope, faBook, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import '../styles/Help.css';

const Help = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const faqData = [
        {
            question: "How do I create a new vote or campaign?",
            answer: "Go to the Elections or Campaign section in the sidebar, then click the 'Create New' button. Fill the form and submit."
        },
        {
            question: "How do I reset my password?",
            answer: "Go to Settings > Security Settings. Enter a new password and confirm it to update your credentials."
        },
        {
            question: "How to manage or add new candidates?",
            answer: "Visit the Candidates section in your dashboard to add, edit, or remove candidates."
        },
        {
            question: "Why can't I access some dashboard features?",
            answer: "Some features are restricted depending on your account role (User / Admin). Contact support for role upgrade."
        }
    ];

    return (
        <div className="help-wrapper">
            <div className="help-page content-centered">
            
                <div className="help-header">
                    <h1><FontAwesomeIcon icon={faQuestionCircle} /> Help Center</h1>
                    <p>Your place to find answers, tutorials, and support.</p>
                </div>

                <div className="help-content">

                    {/* FAQ Section */}
                    <section className="help-card">
                        <h2>
                            <FontAwesomeIcon icon={faBook} className="icon" />
                            Frequently Asked Questions
                        </h2>

                        <div className="faq-list">
                            {faqData.map((item, index) => (
                                <div key={index} className="faq-item">
                                    <div className="faq-question" onClick={() => toggleFAQ(index)}>
                                        <span>{item.question}</span>
                                        <FontAwesomeIcon
                                            icon={faChevronDown}
                                            className={`arrow ${activeIndex === index ? "open" : ""}`}
                                        />
                                    </div>
                                    <div className={`faq-answer ${activeIndex === index ? "show" : ""}`}>
                                        <p>{item.answer}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Contact Support */}
                    <section className="help-card contact-card">
                        <h2>
                            <FontAwesomeIcon icon={faEnvelope} className="icon" />
                            Contact Support
                        </h2>

                        <p>If you need additional help, feel free to reach out to our support team.</p>

                        <a href="mailto:support@blocvote.com" className="contact-btn">
                            <FontAwesomeIcon icon={faEnvelope} />
                            Send us an email
                        </a>
                    </section>

                    {/* Documentation */}
                    <section className="help-card">
                        <h2>
                            <FontAwesomeIcon icon={faBook} className="icon" />
                            Documentation & Tutorials
                        </h2>

                        <ul className="doc-list">
                            <li><a href="#">📘 Getting Started Guide</a></li>
                            <li><a href="#">🎯 How to Create a Vote</a></li>
                            <li><a href="#">👥 Managing Voters & Candidates</a></li>
                            <li><a href="#">⚙️ System & Security Settings</a></li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Help;
