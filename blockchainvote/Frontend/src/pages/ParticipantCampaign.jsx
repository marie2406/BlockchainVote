
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import Tabar from '../components/dashCamp/Tabar';
import ParticipantManagement from '../components/dashCamp/ParticipantManagement';
import ParticipantTable from '../components/dashCamp/ParticipantTable';
import FooterDash from '../components/camps/footerDash';
import "../styles/DashCampaign.css";

const ParticipantCampaign = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('Participants');

    useEffect(() => {
        const pathMapping = {
            '/OverviewCampaign': 'Overview',
            '/ParticipantCampaign': 'Participants',
            '/CampaignReward': 'Rewards',
            '/InventoryCampaign': 'Rewards Inventory',
            '/PlayPointCampaign': 'Playing Points',
            '/EntryCampaign': 'Entry Channels',
            '/AnalyticsCampaign': 'Analytics',
        };
        setActiveTab(pathMapping[location.pathname] || 'Overview');
    }, [location.pathname]); // Dépendance sur le chemin actuel

    const handleBack = () => {
        navigate('/campaigns');
    };

    const handleEdit = () => {
        navigate('/edit-campaign/Summer%20Product%20Launch'); // Redirection vers la page d'édition de campagne
    };

    const handleDelete = () => {
        // Logique pour supprimer la campagne
    };

    return (
        <div className="dashboard">
            <style>
                {`
                            .edit-button, .delete-button {
                                flex-grow: 1; /* Prend toute la largeur disponible */
                                padding: 15px; /* Ajoute de l'espace à l'intérieur des boutons */
                                border: none;
                                border-radius: 5px; /* Coins arrondis */
                                cursor: pointer;
                                font-weight: bold;
                                flex-basis: 8%; /* Prend presque toute la largeur */
                                font-size: 16px; /* Taille de police ajustée */
                            }
            
                            .delete-button {
                                background-color: #dc3545; /* Rouge */
                                border: none;
                                color: white;
                                padding: 10px 20px;
                                border-radius: 5px;
                                cursor: pointer;
                                margin-top: 0px;
                            }
                            `}
            </style>
            <div className="dashboard-content">
                <div className="edit-campaign-container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <div className="left-section">
                        <span className="back-navigation">
                            <button className="back-button" onClick={handleBack}>
                                &lt; Back to Campaign List
                            </button>
                        </span>
                        <span className="separator">|</span>
                        <span className="edit-title">
                            <h1>Summer Product Launch</h1>
                            <p>Campaign (ID: 1)</p>
                        </span>
                        <span className="status">
                            <span className="status-indicator active">
                                <FontAwesomeIcon icon={faPlay} style={{ color: '#4caf50', marginRight: '5px' }} />
                                Active
                            </span>
                        </span>
                    </div>
                    <div className="right-section">
                        <button
                            className="edit-button"
                            onClick={handleEdit}
                            style={{
                                minWidth: '150px',
                                maxWidth: '150px',
                                minHeight: '40px',
                                maxHeight: '50px'
                            }}
                        >
                            Edit Campaign
                        </button>
                        <button
                            className="delete-button"
                            onClick={handleDelete}
                            style={{
                                minWidth: '100px',
                                maxWidth: '150px',
                                minHeight: '40px',
                                maxHeight: '50px'
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
                <div className="content-section">
                    <h2 style={{ fontSize: '20px' }}>Launch campaign for new summer collection with influencer partnerships and social media integration across multiple platforms.</h2>
                </div>
                <Tabar activeTab={activeTab} onTabChange={setActiveTab} />
                <ParticipantManagement />
                <ParticipantTable />
                <FooterDash />
            </div>
        </div>
    );
};

export default ParticipantCampaign;