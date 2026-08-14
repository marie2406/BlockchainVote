
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Steps from '../components/camps/Steps';
import DetailCamp from '../components/camps/DetailCamp';
import NavigateButtons from '../components/camps/NavigateButtons';

const Step5Component = () => {
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(4); // Commencer à 3 pour Step 4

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
                    <DetailCamp />
                </div>
                <NavigateButtons onPrevious={handlePrevious} onNext={handleNext} />
            </div>
        </div>
    );
};

export default Step5Component;