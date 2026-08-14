
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../../styles/dashCampCSS/CardStats.css';

const CardStats = ({ title, defaultDescription, defaultQuantity, icon, iconStyle, iconMovement, isSpecial, highlight }) => {
  const [description, setDescription] = useState(defaultDescription);
  const [quantity, setQuantity] = useState(defaultQuantity);
  const [isMoved, setIsMoved] = useState(false); // État pour contrôler le mouvement

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('YOUR_API_ENDPOINT'); // Remplacez par l'URL de l'API
        setDescription(response.data.description || defaultDescription);
        setQuantity(response.data.quantity || defaultQuantity);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
    setIsMoved(true); // Active le mouvement après le chargement
  }, [defaultDescription, defaultQuantity]);

  return (
    <div className="cardStats-container">
    <div className="card-card" style={{ backgroundColor: highlight ? '#e6f0fa' : 'white' }}>
      <h2 
    style={{
        margin: 0,            // Supprime la marge par défaut
        fontSize: '16px',     // Taille de la police
        color: '#555',        // Couleur du texte
        fontWeight: 500,      // Poids de la police
        marginLeft: '50px',   // Marge à gauche
        marginBottom: '10px',   // Marge à gauche
        marginTop: '6%'       // Marge en haut
    }}
>
    {title}
</h2>
      <p style={{ marginLeft:'50px', marginTop:'-8%'}} className={`cart ${isSpecial ? 'spe-cart' : ''}`}>{quantity}</p>
      {description && <p className="pourcentage">{description}</p>}
      <div className={`card-icon ${iconMovement}`} style={iconStyle}> 
        <FontAwesomeIcon icon={icon} />
      </div>
    </div>
    </div>
  );
};

export default CardStats;
