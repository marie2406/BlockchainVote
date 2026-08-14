import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CampaignForm from '../components/camps/campaignForm';
import Steps from '../components/camps/Steps';
import NavigateButtons from '../components/camps/NavigateButtons';
import "../styles/EditCampaigns.css";

const EditCampaign = () => {
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(0); // État pour suivre l'étape active

    const handleBack = () => {
        navigate('/campaigns'); 
    };
    const handleNext = () => {
        if (activeStep < 4) {
            setActiveStep(activeStep + 1); // Avancer à l'étape suivante
            navigate(`/campaign-step-${activeStep + 2}`); // Redirige vers la page de l'étape suivante
        } else {
            // Logique pour soumettre le formulaire ou rediriger à la fin
            console.log("Final step reached");
        }
    };

    // Fonction pour revenir à l'étape précédente à faire 
    const handlePrevious = () => {
        if (activeStep > 0) {
            setActiveStep(activeStep - 1); // Revenir à l'étape précédente
            navigate(`/campaign-step-${activeStep}`); // Redirige vers la page de l'étape précédente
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
                    <div className="divid"></div> {/* Ligne de séparation en bas */}
                </div>
                <Steps activeStep={activeStep} /> {/* Passez l'étape active ici */}
                <CampaignForm />
                {/* Ajoutez d'autres composants/formulaires pour chaque étape ici */}
                <NavigateButtons onPrevious={handlePrevious} onNext={handleNext} />
            </div>
        </div>
    );
};

export default EditCampaign;
