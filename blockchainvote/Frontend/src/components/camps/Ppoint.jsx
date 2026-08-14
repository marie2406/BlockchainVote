import React from 'react';
import "../../styles/campsCSS/Rewards.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGift } from '@fortawesome/free-solid-svg-icons';

const Ppoint = ({ onPointAddClick }) => {
    return (
        <div className="reward">
            <div className="rewards-header">
                <div>
                    <h1 className="title">Playing points</h1>
                </div>
                <button className="create-button" onClick={onPointAddClick}>+ Add Playing Point</button>
            </div>
            <div className="rewards-container">
                <div className="icon" style={{ backgroundColor: '#fafdfdff', color: '#858686ff', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FontAwesomeIcon icon={faGift} />
                </div>
                <div className="rewards-content">
                    <p style={{ fontWeight: 'bold', fontSize: '15px', color: 'black' }}>No playing points added yet</p>
                    <p>Add rewards that participants can win in your campaign.</p>
                    <button className="add-reward-button" onClick={onPointAddClick}>+ Add Your First Playing Point</button>
                </div>
            </div>
        </div>
    );
};

export default Ppoint;