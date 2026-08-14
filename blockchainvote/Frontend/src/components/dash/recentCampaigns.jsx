// import React from 'react';
// import { useNavigate } from 'react-router-dom'; // useNavigate pour la redirection
// import { FaCalendarAlt, FaUserFriends, FaGift, FaDollarSign } from 'react-icons/fa';
// import '../../styles/dashCSS/recentCampaigns.css'; 

// const RecentCampaigns = () => {
//   const navigate = useNavigate(); // Hook pour la redirection

//   const handleViewAllClick = () => {
//     navigate('/page-x'); // Remplacez '/page-x' 
//   };

//   const campaigns = [
//   {
//     title: 'Summer Product Launch',
//     description: 'Launch campaign for new summer collection with influencer partnerships',
//     date: '1/15/2024',
//     status: 'Active',
//     amount: 'XAF 5,000',
//     participants: 1250,
//     prizes: 50,
//   },
//   {
//     title: 'Holiday Giveaway',
//     description: "Valentine's Day promotional campaign with gift card prizes",
//     date: '2/1/2024',
//     status: 'Upcoming',
//     amount: 'XAF 3,000',
//     participants: 0,
//     prizes: 25,
//   },
//   {
//     title: 'Brand Awareness Campaign',
//     description: 'Year-end brand awareness campaign with social media integration',
//     date: '12/1/2023',
//     status: 'Completed',
//     amount: 'XAF 8,000',
//     participants: 3200,
//     prizes: 100,
//     noBorder: true,
//   },
// ];

//   return (
//     <div className="recent-campaigns">
//       <div className="header">
//         <h2>Recent Campaigns</h2>
//         <button className="view-all" onClick={handleViewAllClick}>View All</button>
//       </div>
//       <ul>
//   {campaigns.map((campaign, index) => (
//     <li key={index} className={`campaign-item ${campaign.status.toLowerCase()}`}>
//       <div>
//         <h3>
//           {campaign.title} 
//           <span className={`status ${campaign.status.toLowerCase()}`}>{campaign.status}</span>
//         </h3>
//         {/* <p>{campaign.description}</p> */}
//               <p style={{ marginBottom: campaign.title === 'Brand Awareness Campaign' ? '5px' : '0',  }} className="campaign-description">
//              {campaign.description}
//               </p>
//         <p className={`meta ${campaign.noBorder ? 'no-border' : ''}`}>
//           <FaCalendarAlt className="emod" />
//           <span>{campaign.date}</span>
//           <FaUserFriends className="emod" />
//           <span>{campaign.participants}</span> {/* Afficher le nombre de participants */}
//           <FaGift className="emod" />
//           <span>{campaign.prizes}</span> {/* Afficher le nombre de prix */}
//           <FaDollarSign className="emod" />
//           <span>{campaign.amount}</span>
//         </p>
//       </div>
//     </li>
//   ))}
// </ul>
//     </div>
//   );
// };

// export default RecentCampaigns;




import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate pour la redirection
import { FaCalendarAlt, FaUserFriends, FaGift, FaDollarSign } from 'react-icons/fa';
import axios from 'axios';
import '../../styles/dashCSS/recentCampaigns.css'; 

const RecentCampaigns = () => {
  const navigate = useNavigate(); // Hook pour la redirection
  const [campaigns, setCampaigns] = useState([]); // État pour les campagnes
  const defaultCampaigns = [
    {
      title: 'Summer Product Launch',
      description: 'Launch campaign for new summer collection with influencer partnerships',
      date: 'N/A',
      status: 'Active',
      amount: 'XAF 0',
      participants: 0,
      prizes: 0,
    },
    {
      title: 'Holiday Giveaway',
      description: "Valentine's Day promotional campaign with gift card prizes",
      date: 'N/A',
      status: 'Upcoming',
      amount: 'XAF 0',
      participants: 0,
      prizes: 0,
    },
    {
      title: 'Brand Awareness Campaign',
      description: 'Year-end brand awareness campaign with social media integration',
      date: 'N/A',
      status: 'Completed',
      amount: 'XAF 0',
      participants: 0,
      prizes: 0,
      noBorder: true,
    },
  ];

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await axios.get('https://api.example.com/campaigns'); // Remplacez par l'URL de l'API
        setCampaigns(response.data); // Mettre à jour l'état avec les données récupérées
      } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
        setCampaigns(defaultCampaigns); // Utiliser les valeurs par défaut en cas d'échec
      }
    };

    fetchCampaigns();
  }, []); // Le tableau vide [] signifie que l'effet s'exécute une seule fois lors du premier rendu

  const handleViewAllClick = () => {
    navigate('/page-x'); // A remplacer '/page-x'
  };

  return (
    <div className="recent-campaigns">
      <div className="header">
        <h2>Recent Campaigns</h2>
        <button className="view-all" onClick={handleViewAllClick}>View All</button>
      </div>
      <ul>
        {campaigns.map((campaign, index) => (
          <li key={index} className={`campaign-item ${campaign.status.toLowerCase()}`}>
            <div>
              <h3>
                {campaign.title} 
                <span className={`status ${campaign.status.toLowerCase()}`}>{campaign.status}</span>
              </h3>
              {/* <p>{campaign.description}</p> */}
             <p style={{ marginBottom: campaign.title === 'Brand Awareness Campaign' ? '5px' : '0',  }} className="campaign-description">
             {campaign.description}
              </p>
              <p className={`meta ${campaign.noBorder ? 'no-border' : ''}`}>
                <FaCalendarAlt className="emod" />
                <span>{campaign.date}</span>
                <FaUserFriends className="emod" />
                <span>{campaign.participants}</span>
                <FaGift className="emod" />
                <span>{campaign.prizes}</span>
                <FaDollarSign className="emod" />
                <span>{campaign.amount}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentCampaigns;