
import React from 'react';
import CRewards from '../components/camps/CRewards';


const AddRewards = () => {
    return (
        <div style={styles.dashboard}>
            <div style={styles.dashboardContent}>
                <div style={styles.editCampaignContainer}>
                    {/* Contenu optionnel ici */}
                </div>
                <div style={styles.stepContainer}>
                    <CRewards />
                </div>
            </div>
        </div>
    );
};

// Styles en ligne
const styles = {
    dashboard: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '10px', // Réduit le padding pour monter le contenu
        boxSizing: 'border-box',
    },
    dashboardContent: {
        width: '100%',
        maxWidth: '1200px', // Optionnel : limite la largeur max
        display: 'flex',
        flexDirection: 'column',
    },
    editCampaignContainer: {
        width: '100%',
        marginBottom: '20px',
    },
    stepContainer: {
        width: '-115%',
        marginTop: '-25px', // Ajoute un peu d'espace entre les éléments
    },
};

export default AddRewards;