import React from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSide from '../components/LeftSide'; 
import CampaignBudgetCard from "../components/CampaignBudgetCard"; 
import Header from '../components/Header';
import { useTranslation } from 'react-i18next';
import '../styles/Message.css'; 

const Message = () => {
  const { t } = useTranslation();

  return (
    <div className="signup-background">
      <LeftSide />
      <CampaignBudgetCard />
      <div className="signup-container">
        <Header isLogin={false} />
      <h2>{t('signup_success')}</h2>
      <p>{t('activation_link_message')}</p>
    </div>
    </div>
  );
};

export default Message;