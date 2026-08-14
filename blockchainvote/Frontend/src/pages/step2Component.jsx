
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Steps from '../components/camps/Steps';
import Rewards from '../components/camps/Rewards';
import AddRewards from './AddRewards'; // Importer le composant AddRewards
import NavigateButtons from '../components/camps/NavigateButtons';


const Step2Component = () => {
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(1);
    const [showAddRewards, setShowAddRewards] = useState(false); // État pour afficher AddRewards

    const handleBack = () => {
        navigate('/campaigns'); 
    };

    const handleNext = () => {
        if (activeStep < 4) {
            setActiveStep(activeStep + 1);
            navigate(`/campaign-step-${activeStep + 2}`);
        } else {
            console.log("Final step reached");
        }
    };

    const handlePrevious = () => {
        if (activeStep > 0) {
            setActiveStep(activeStep - 1); // Revenir à l'étape précédente
            navigate(`/edit-campaign/Summer%20Product%20Launch`); // Redirige vers la page de l'étape précédente
        }
    };

    const handleAddRewardClick = () => {
        setShowAddRewards(true); // Afficher le composant AddRewards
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
                    {showAddRewards ? (
                        <AddRewards /> // Afficher uniquement le formulaire
                    ) : (
                        <Rewards onAddRewardClick={handleAddRewardClick} />
                    )}
                </div>
                <NavigateButtons onPrevious={handlePrevious} onNext={handleNext} />
            </div>
        </div>
    );
};

export default Step2Component;