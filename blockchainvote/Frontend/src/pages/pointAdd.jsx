import React from 'react';
import PlayP from '../components/camps/playP';

const PointAdd = () => {
    return (
        <div style={styles.dashboard}>
            <div style={styles.dashboardContent}>
                <div style={styles.editCampaignContainer}>
                    {/* Contenu optionnel ici */}
                </div>
                <div style={styles.stepContainer}>
                    <PlayP /> {/* Utilisez PlayP avec une majuscule */}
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
        padding: '10px',
        boxSizing: 'border-box',
    },
    dashboardContent: {
        width: '100%',
        maxWidth: '1200px',
        display: 'flex',
        flexDirection: 'column',
    },
    editCampaignContainer: {
        width: '100%',
        marginBottom: '20px',
    },
    stepContainer: {
        width: '-115%',
        marginTop: '-30px',
    },
};

export default PointAdd;