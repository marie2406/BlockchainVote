import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faChartBar, faWallet } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom'; 
import '../../styles/dashCSS/quickAction.css';

const QuickAction = () => {
  const [activeButton, setActiveButton] = useState(null);
  const navigate = useNavigate(); // Initialisez useNavigate

  const handleButtonClick = (index) => {
    setActiveButton(index);
    
    setTimeout(() => {
      if (index === 0) {
        navigate('/campaign'); // Redirection vers la page de campagne
      } else if (index === 1) {
        navigate('/reports'); // Redirection vers la page de rapports
      } else if (index === 2) {
        navigate('/wallet'); // Redirection vers la page de gestion de portefeuille
      }
    }, 400); // Délai de 400 ms avant la redirection (modifiable à la guise )
  };

  return (
    <div className="quick-actions">
      <h2>Quick Actions</h2>
      <div className="action-cards">
        <div className="action-card">
          <div className="icon" style={{ backgroundColor: '#d6f4f8ff', color:'#3179ccff' }}>
            <FontAwesomeIcon icon={faPlus} />
          </div>
          <h3>Create Campaign</h3>
          <p style={{marginTop: '-12%', marginBottom:'10px'}}>Start a new marketing campaign</p>
          <button 
            className="action-button" 
            style={activeButton === 0 ? { backgroundColor: '#007bff', color: 'white' } : { backgroundColor: 'white', color: 'black' }} 
            onClick={() => handleButtonClick(0)}
          >
            Create Campaign
          </button>
        </div>
        <div className="action-card">
          <div className="icon" style={{ backgroundColor: '#cff7d2ff', color:'#31cc3bff' }}>
            <FontAwesomeIcon icon={faChartBar} />
          </div>
          <h3>View Reports</h3>
          <p style={{marginTop: '-12%', marginBottom:'10px'}}>Analyze performance metrics</p>
          <button 
            className="action-button" 
            style={activeButton === 1 ? { backgroundColor: '#007bff', color: 'white' } : { backgroundColor: 'white', color: 'black' }} 
            onClick={() => handleButtonClick(1)}
          >
            View Reports
          </button>
        </div>
        <div className="action-card">
          <div className="icon" style={{ backgroundColor: '#f6d9faff', color:'#9b4fd8ff' }}>
            <FontAwesomeIcon icon={faWallet} />
          </div>
          <h3>Manage Wallet</h3>
          <p style={{marginTop: '-12%', marginBottom:'10px'}}>Add funds or view transactions</p>
          <button 
            className="action-button" 
            style={activeButton === 2 ? { backgroundColor: '#007bff', color: 'white' } : { backgroundColor: 'white', color: 'black' }} 
            onClick={() => handleButtonClick(2)}
          >
            Manage Wallet
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickAction;