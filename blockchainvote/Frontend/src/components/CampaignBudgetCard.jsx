import React from "react";
import '../styles/campaignBudgetCard.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const CampaignBudgetCard = () => (
  <div className="container-card">
    <div className="campaign-budget-card">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-700">Campaign Budget</span>
        <span className="text-xs text-green-600 font-bold">ACTIVE</span>
      </div>
      <div className="budget-card">
        <div className="budget-item">
          <div className="budget-title">
            <span className="rew-Icon">
              <i className="fas fa-tachometer-alt"></i>
              {/* Icône pour Reward Pool */}
            </span>
            <span>Reward Pool</span>
          </div>
          <span className="font-semibold text-gray-800">XAF 5,000</span>
        </div>
        <div className="budget-item">
          <div className="budget-title">
            <span className="part-Icon">
              <i className="fas fa-users"></i>
              {/* Icône pour Participants */}
            </span>
            <span>Participants</span>
          </div>
          <span className="font-semibold text-gray-800">1,247</span>
        </div>
        <div className="budget-item">
          <span className="text-gray-500 text-sm">Total Spent</span>
          <span className="font-bold text-blue-700">XAF 3,245.80</span>
        </div>
      </div>
    </div> </div>

);

export default CampaignBudgetCard;