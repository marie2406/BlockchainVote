

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Steps from '../components/camps/Steps';
import Ppoint from '../components/camps/Ppoint';
import NavigateButtons from '../components/camps/NavigateButtons';
import PointAdd from './PointAdd';

const Step3Component = () => {
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(2);
    const [showPointAdd, setShowPointAdd] = useState(false);

    const handleBack = () => {
        navigate('/campaigns');
    };

    const handleNext = () => {
        if (activeStep < 4) {
            setActiveStep(prevStep => {
                const newStep = prevStep + 1;
                navigate(`/campaign-step-${newStep + 1}`);
                return newStep;
            });
        } else {
            console.log("Final step reached");
        }
    };

    const handlePrevious = () => {
        if (activeStep > 0) {
            setActiveStep(prevStep => {
                const newStep = prevStep - 1;
                navigate(`/campaign-step-${newStep + 1}`);
                return newStep;
            });
        }
    };

    const handlePointAddClick = () => {
        setShowPointAdd(true);
    };

    return (
        <div className="dashboard">
            <div className="dashboard-content">
                <div className="edit-campaign-container">
                    <span className="back-navigation">
                        <button className="back-button" onClick={handleBack}>
                            &lt; Back to Campaign List
                        </button>
                    </span>
                    <span className="separator">|</span>
                    <span className="edit-title">
                        <h1>Edit Campaign</h1>
                        <p>Update your campaign details</p>
                    </span>
                    <div className="divid"></div>
                </div>
                <div className="step-container">
                    <Steps activeStep={activeStep} />
                    {showPointAdd ? (
                        <PointAdd /> // Afficher le formulaire
                    ) : (
                        <Ppoint onPointAddClick={handlePointAddClick} />
                    )}
                </div>
                <NavigateButtons onPrevious={handlePrevious} onNext={handleNext} />
            </div>
        </div>
    );
};

export default Step3Component;















