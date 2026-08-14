import React from 'react';
import '../../styles/dashCampCSS/BasicInfo.css';

const BasicInfo = () => {
    return (
        <div className="basic-info-container">
            <h2 className="basic-info-title">Basic Info</h2>
            <div className="info-item">
                <span className="info-label">Country</span>
                <span className="info-value">Cameroon</span>
            </div>
            <div className="info-item">
                <span className="info-label">Age Range</span>
                <span className="info-value">18 - 45</span>
            </div>
            <div className="info-item">
                <span className="info-label">Gender</span>
                <span className="info-value">All Genders</span>
            </div>
            <div className="info-item">
                <span className="info-label">Win Probability</span>
                <span className="info-value">15%</span>
            </div>
            <div className="info-item">
                <span className="info-label">Max Wins per User</span>
                <span className="info-value">1</span>
            </div>
        </div>
    );
};

export default BasicInfo;