import React , { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import '../../styles/dashCampCSS/ParticipantManagement.css';

const CampaignRecent = () => {
    const [status, setStatus] = useState('All Status');


    const recents = [
        { id: 'SJ', participants: 'Sarah Johnson', rewardType: 'AireTime', value: 'XAF 5000',date: '2/1/2024', status: 'Active' },
        { id: 'MC', participants: 'Michael Chen', rewardType: 'Data Bundle', value: 'XAF 10000',date: '2/1/2024', status: 'Active' },
        { id: 'ER', participants: 'Emily Rodriguez', rewardType: 'physical Gift', value: 'XAF 25000',date: '2/1/2024', status: 'Active' },
        { id: 'DW', participants: 'David Wilson', rewardType: 'SMS Bundle', value: 'XAF 3000',date: '2/1/2024', status: 'Inactive' },
        { id: 'JB', participants: 'Jessica Brown', rewardType: 'AireTime', value: 'XAF 5000',date: '2/1/2024', status: 'Active' }
    ];


    const handleStatusChange = (event) => {
        setStatus(event.target.value);
        // Logique pour filtrer les résultats selon le statut sélectionné peut être ajoutée ici
    };


    return (
        <div style={{backgroundColor:'white'}} className="participant-management">
            <h2 style={{color:'black'}} >Recent Reward</h2>
            <div style={{width:'40%',marginLeft:'60%'}} className="searcontainer">
                <input 
                    type="text" 
                    placeholder="Search participants..." 
                    className="searinput"
                    style={{borderRadius:'10px'}}
                />
                {/* <FontAwesomeIcon icon={faSearch} className="search-icon" /> */}
                 <select style={{width:'20%', borderRadius:'10px'}} value={status} onChange={handleStatusChange} className="statuSelect">
                    <option value="All Status">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Ended">Ended</option>
                </select>
            </div>


<div style={{backgroundColor:'white'}} className="participant-table-container">
            <table className="recent-table">
                <thead>
                    <tr>
                        <th></th>
                        <th style={{padding:'10px'}}>Participants</th>
                        <th>Reward Type</th>
                        <th>Value</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {recents.map((recent) => (
                        <tr key={recent.id}>

                            <td>
                                <span
                                    style={{
                                        display: 'inline-block',
                                        width: '30px',  // Largeur du cercle
                                        height: '30px', // Hauteur du cercle
                                        borderRadius: '50%', // Forme circulaire
                                        backgroundColor: 'rgba(173, 216, 230, 0.6)', // Couleur de fond
                                        color: '#2196f3', // Couleur du texte
                                        textAlign: 'center', // Centrer le texte
                                        lineHeight: '30px', // Alignement vertical
                                        fontWeight: 'bold', // Texte en gras
                                        marginRight: '10px', // Espace à droite
                                        fontSize: '0.8em' // Réduit la taille de la police
                                    }}
                                >
                                    {recent.id}
                                </span>
                            </td>

                            <td>{recent.participants}</td>
                            <td>{recent.rewardType}</td>
                            <td>{recent.value}</td>
                            <td>{recent.date}</td>
                            <td style={{backgroundColor:'transparent'}} className={`recentstatus ${recent.status.toLowerCase()}`}>
                                {/* <span style={{ marginLeft: '10px',height:'-5%',width:'-5%' }}>
                                    {participant.status === "Active" }
                                    {participant.status === "Scheduled"}
                                    {participant.status === "Ended"}
                                </span>
                                <span>{participant.status}</span> */}
                                <span
                                    style={{
                                        display: 'inline-block',
                                        padding: '5px 10px',
                                        borderRadius: '20px',
                                        fontWeight: 'bold',
                                        marginLeft: '10px',
                                        fontSize: '0.9em',    // Réduire la taille de la police
                                        backgroundColor: recent.status === "Active" ? 'rgba(76, 175, 80, 0.3)' :
                                            recent.status === "Scheduled" ? 'rgba(33, 150, 243, 0.3)' : // Couleur bleue pour "Scheduled"
                                            recent.status === "Inactive" ? 'rgba(170, 168, 166, 0.3)' :
                                            'transparent', // Couleur de fond par défaut
                                        color: recent.status === "Active" ? '#4caf50' :
                                            recent.status === "Scheduled" ? '#2196f3' : // Couleur de texte pour "Scheduled"
                                            recent.status === "Inactive" ? '#2b2a2aff' :
                                            '#000' // Couleur de texte par défaut
                                    }}
                                >
                                    {recent.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
</div>

        </div>

        
    );
};

export default CampaignRecent;