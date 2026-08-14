// import React, { useEffect, useState } from 'react';
// import apiService from '../Api/apiService';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// const Stats = ({ title, icon, defaultStatistic, defaultDescription }) => {
//   const [statistic, setStatistic] = useState(defaultStatistic);
//   const [description, setDescription] = useState(defaultDescription);
  
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await apiService.get(`/stats/${userId}`);
//         const data = response.data;
//         setStatistic(data.statistic || defaultStatistic);
//         setDescription(data.description || defaultDescription);
//       } catch (error) {
//         console.error('Error fetching data:', error);
//         setStatistic(defaultStatistic);
//         setDescription(defaultDescription);
//       }
//     };

//     fetchData();
//   }, [defaultStatistic, defaultDescription, userId]);

//   return (
//     <div className="card">
//       <h2>{title}</h2>
//       <p className="count">{statistic}</p>
//       <p className="percentage">{description}</p>
//       <div className="icon">
//         <FontAwesomeIcon icon={icon} />
//       </div>
//     </div>
//   );
// };

// export default Stats;






import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../../styles/dashCSS/stats.css';

const Stats = ({ title, defaultDescription, defaultQuantity, icon, iconStyle, iconMovement, isSpecial, highlight }) => {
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
    <div className="stat-card" style={{ backgroundColor: highlight ? '#e6f0fa' : 'white' }}>
      <h2 style={{fontSize:'20px'}}>{title}</h2>
      <p className={`count ${isSpecial ? 'special-count' : ''}`}>{quantity}</p>
      {description && <p className="percentage">{description}</p>}
      <div className={`stat-icon ${iconMovement}`} style={iconStyle}> 
        <FontAwesomeIcon icon={icon} />
      </div>
    </div>
  );
};

export default Stats;