
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faDollarSign, faUsers, faCalendarTimes, faCalendar } from '@fortawesome/free-solid-svg-icons';
import Tabar from '../components/dashCamp/Tabar';
import CardStats from '../components/dashCamp/CardStats';
import BudgetUtilization from '../components/dashCamp/BudgetUtilization';
import BasicInfo from '../components/dashCamp/BasicInfo';
import CampaignAction from '../components/dashCamp/CampaignAction';
import "../styles/DashCampaign.css";


const OverviewCampaign = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Overview'); // Initialisation de activeTab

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

                {/* Affichage conditionnel basé sur activeTab */}
                {activeTab === 'Overview' && (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        margin: '20px 0', // Marge autour du conteneur
                        gap: '20px' // Espace entre les cartes
                    }}>
                        <CardStats
                            title="Total Campaigns"
                            defaultDescription=""
                            defaultQuantity="XAF 15K"
                            icon={faDollarSign}
                            iconStyle={{ color: 'blue', fontSize: '24px', marginRight: '65%' }}
                        />
                        <CardStats
                            title="Total Participants"
                            defaultDescription=""
                            defaultQuantity="1/15/2024"
                            icon={faCalendar}
                            iconStyle={{ color: '#2ecc71', fontSize: '24px', backgroundColor: '#a9f5b6d7', marginRight: '65%' }}
                        />
                        <CardStats
                            title="Prizes Distributed"
                            defaultDescription=""
                            defaultQuantity="3/15/2024"
                            icon={faCalendarTimes}
                            iconStyle={{ color: '#eb0c0cd7', fontSize: '24px', backgroundColor: '#f5a9a9d7', marginRight: '65%' }}
                        />
                        <CardStats
                            title="Wallet Balance"
                            defaultDescription=""
                            defaultQuantity="2,847"
                            icon={faUsers}
                            iconStyle={{ color: '#a816d4d7', fontSize: '24px', backgroundColor: '#dee5f1d7', marginRight: '65%' }}
                            isSpecial={true}
                            highlight={false}
                        />
                    </div>
                )}

                {/* Autres composants */}
                <BudgetUtilization />
                <BasicInfo />
                <CampaignAction />
            </div>
        </div>
    );
};

export default OverviewCampaign;
