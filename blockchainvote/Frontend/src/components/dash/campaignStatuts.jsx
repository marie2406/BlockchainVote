import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../styles/dashCSS/campaignStatuts.css'; 

const CampaignStatus = ({ defaultActive = 1, defaultUpcoming = 1, defaultCompleted = 1 }) => {
  const [activeCampaigns, setActiveCampaigns] = useState(defaultActive);
  const [upcomingCampaigns, setUpcomingCampaigns] = useState(defaultUpcoming);
  const [completedCampaigns, setCompletedCampaigns] = useState(defaultCompleted);

  useEffect(() => {
    const fetchCampaignData = async () => {
      try {
        const response = await axios.get('YOUR_API_ENDPOINT'); // Remplacez par l'URL de l'API
        const data = response.data;

        // Mise à jour des états avec les données de l'API
        setActiveCampaigns(data.active || defaultActive);
        setUpcomingCampaigns(data.upcoming || defaultUpcoming);
        setCompletedCampaigns(data.completed || defaultCompleted);
      } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
        // Les valeurs par défaut sont déjà définies dans useState
      }
    };

    fetchCampaignData();
  }, [defaultActive, defaultUpcoming, defaultCompleted]);

  return (
    <div className="camp">
      <h2>Campaign Status</h2>
      <div className="citem">
        <span className="active"></span> Active Campaigns <span className="bilan"style={{ color: 'green' }}>{activeCampaigns}</span>
      </div>
      <div className="citem">
        <span className="upcoming"></span> Upcoming Campaigns <span className="bilan"style={{ color: 'blue' }}>{upcomingCampaigns}</span>
      </div>
      <div className="citem">
        <span className="completed"></span> Completed Campaigns <span className="bilan">{completedCampaigns}</span>
      </div>
    </div>
  );
};

export default CampaignStatus;