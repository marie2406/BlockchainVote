import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import '../../styles/dashCampCSS/ParticipantManagement.css';

const ParticipantManagement = ({ onFilterChange }) => {
    const [status, setStatus] = useState('All Status');
    const [searchTerm, setSearchTerm] = useState('');

    const handleStatusChange = (event) => {
        const selectedStatus = event.target.value;
        setStatus(selectedStatus);
        onFilterChange(selectedStatus);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        // Optionnel : Si on souhaites aussi filtrer les participants par recherche
        // onFilterChange(status, event.target.value);
    };

    return (
        <div className="participant-management">
            <h2>Participant Management</h2>
            <div style={{ width: '40%', marginLeft: 'auto', display: 'flex', alignItems: 'center' }} className="searcontainer">
                <input 
                    type="text" 
                    placeholder="Search participants..." 
                    className="searinput"
                    style={{borderRadius:'10px'}}
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
                {/* <FontAwesomeIcon icon={faSearch} className="search-icon" /> */}
                <select style={{width:'20%', height:'40px', borderRadius:'10px'}} value={status} onChange={handleStatusChange} className="statuSelect">
                    <option value="All Status">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Ended">Ended</option>
                </select>
            </div>
        </div>
    );
};

export default ParticipantManagement;




















// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// // Assurez-vous d'importer la bonne icône (ici, faSearch du style solid)
// import { faSearch } from '@fortawesome/free-solid-svg-icons'; 

// function ParticipantManagement() {
//   return (
//     <div className="participant-management-header">
//       <h2>Participant Management</h2>
//       <div className="searcontainer"> {/* Ce div contient l'input et le bouton "All Status" */}
//         <div className="search-input-wrapper"> {/* Ce nouveau div enveloppe l'icône et l'input */}
//           <FontAwesomeIcon icon={faSearch} className="search-icon" />
//           <input
//             type="text"
//             placeholder="Search participants..."
//             className="searinput"
//           />
//         </div>
//         <button className="stbutton">All Status</button>
//       </div>
//     </div>
//   );
// }

// export default ParticipantManagement;

/* Fichier CSS */

// .participant-management-header {
//   display: flex;
//   justify-content: space-between; /* Pour espacer le titre et la barre de recherche */
//   align-items: center;
//   padding: 20px;
//   background-color: #fff;
//   border-radius: 8px;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//   margin-bottom: 20px;
// }

// .searcontainer {
//   display: flex; /* Utilise flexbox pour aligner la barre de recherche et le bouton */
//   align-items: center;
//   gap: 10px; /* Espace entre le champ de recherche et le bouton */
//   width: 40%; /* Vous pouvez ajuster cela */
//   margin-left: 60%; /* Vous pouvez ajuster cela, ou mieux utiliser justify-content */
// }

// .search-input-wrapper {
//   position: relative; /* Très important pour le positionnement de l'icône */
//   display: flex; /* Permet d'aligner l'icône et le texte du placeholder */
//   align-items: center;
//   border: 1px solid #ccc;
//   border-radius: 5px;
//   padding: 5px 10px; /* Ajoute un padding interne au wrapper */
//   flex-grow: 1; /* Permet au wrapper de prendre l'espace disponible */
// }

// .searinput {
//   border: none; /* Supprime la bordure par défaut de l'input */
//   outline: none; /* Supprime le focus outline */
//   padding-left: 30px; /* Laisse de l'espace pour l'icône */
//   width: 100%; /* L'input prend toute la largeur disponible dans son wrapper */
//   font-size: 14px;
// }

// .search-icon {
//   position: absolute; /* Positionne l'icône de manière absolue par rapport à .search-input-wrapper */
//   left: 10px; /* Ajuste la position horizontale de l'icône */
//   color: #888; /* Couleur de l'icône */
//   pointer-events: none; /* Empêche l'icône de bloquer les événements de souris sur l'input */
//   font-size: 16px;
// }

// .stbutton {
//   background-color: #e67224ff; /* Couleur de votre bouton "All Status" */
//   color: white;
//   border: none;
//   border-radius: 5px;
//   padding: 8px 15px;
//   cursor: pointer;
//   font-size: 14px;
// }