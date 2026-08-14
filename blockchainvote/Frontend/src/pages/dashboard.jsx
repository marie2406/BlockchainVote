import React from 'react';
import Sidebar from '../components/sidebar';

import Stats from '../components/dash/Stats';
import Voting from '../components/dash/voting';
import Votes from '../components/dash/votes';
import QuickAction from '../components/dash/quickAction';
import CampaignStatuts from '../components/dash/campaignStatuts';
import RecentCampaigns from '../components/dash/recentCampaigns';

import '../styles/Dashboard.css';
import { faBullseye, faUsers, faTrophy, faWallet } from '@fortawesome/free-solid-svg-icons';

const Dashboard = () => {

  // 🔥 On récupère le rôle de l'utilisateur
  const role = localStorage.getItem("role");

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
       

        {/* 👤 USER : affiche seulement Voting */}
        {role === "user" && (
          <>
            <Voting />
          </>
        )}

        {/* 👨‍💼 ADMIN : affiche tout le reste */}
        {role === "admin" && (
          //  <>
          //   <Votes />
          // </>
          
          <>
            {
               <Votes />
            /* 
            
            
              <Stats
                title="Total Campaigns"
                defaultDescription="+12% from last month"
                defaultQuantity="12"
                icon={faBullseye}
                iconStyle={{ color: 'blue', fontSize: '24px' }}
              />

              <Stats
                title="Total Participants"
                defaultDescription="+8% from last month"
                defaultQuantity="8,548"
                icon={faUsers}
                iconStyle={{ color: '#2ecc71', fontSize: '24px' }}
              />

              <Stats
                title="Prizes Distributed"
                defaultDescription="+15% from last month"
                defaultQuantity="234"
                icon={faTrophy}
                iconStyle={{ color: '#c905b8d7', fontSize: '24px' }}
              />

              <Stats
                title="Wallet Balance"
                defaultDescription=""
                defaultQuantity="XAF 150k"
                icon={faWallet}
                iconStyle={{ color: '#3f16d4d7', fontSize: '24px' }}
                isSpecial={true}
                highlight={true}
              />
            </div>

            <QuickAction />
            <CampaignStatuts />
            <RecentCampaigns /> */}
            
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
