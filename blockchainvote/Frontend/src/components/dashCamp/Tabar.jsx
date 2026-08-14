// import React from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faChartLine, faUsers, faGift, faCoins, faSignInAlt, faChartPie, faBurger } from '@fortawesome/free-solid-svg-icons';
// import "../../styles/dashCampCSS/Tabar.css"; 

// const tabs = [
//     { name: 'Overview', icon: faChartLine },
//     { name: 'Participants', icon: faUsers },
//     { name: 'Rewards', icon: faGift },
//     { name: 'Rewards Inventory', icon: faBurger },
//     { name: 'Playing Points', icon: faCoins },
//     { name: 'Entry Channels', icon: faSignInAlt },
//     { name: 'Analytics', icon: faChartPie },
// ];

// const Tabar = ({ activeTab, onTabChange }) => {
//     return (
//         <div className="tab-bar">
//             {tabs.map((tab, index) => (
//                 <div
//                     key={index}
//                     className={`tab ${activeTab === tab.name ? 'active' : ''}`}
//                     onClick={() => onTabChange(tab.name)}
//                 >
//                     <FontAwesomeIcon icon={tab.icon} style={{ marginRight: '5px' }} />
//                     {tab.name}
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default Tabar;















// import React from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faChartLine, faUsers, faGift, faCoins, faSignInAlt, faChartPie, faBurger } from '@fortawesome/free-solid-svg-icons';
// import { Link } from 'react-router-dom'; 
// import "../../styles/dashCampCSS/Tabar.css"; 



// const Tabar = ({ activeTab, onTabChange }) => {


//     const tabs = [
//     { name: 'Overview', icon: faChartLine, path:'/OverviewCampaign'}, 
//     { name: 'Participants', icon: faUsers, path: '/ParticipantCampaign' },
//     { name: 'Rewards', icon: faGift, path: '/CampaignReward' },
//     { name: 'Rewards Inventory', icon: faBurger, path: '/InventoryCampaign' },
//     { name: 'Playing Points', icon: faCoins, path: '/PlayPointCampaign' },
//     { name: 'Entry Channels', icon: faSignInAlt, path: '/EntryCampaign' },
//     { name: 'Analytics', icon: faChartPie, path: '/AnalyticsCampaign' },
// ];

//     return (
//         <div className="tab-bar">
//             {tabs.map((tab, index) => (
//                 <Link
//                     key={index}
//                     to={tab.path}
//                     className={`tab ${activeTab === tab.name ? 'active' : ''}`}
//                     onClick={() => onTabChange(tab.name)}
//                 >
//                     <FontAwesomeIcon icon={tab.icon} style={{ marginRight: '5px' }} />
//                     {tab.name}
//                 </Link>
//             ))}
//         </div>
//     );
// };

//     export default Tabar;


















import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartLine, faUsers, faGift, faCoins, faSignInAlt, faChartPie, faBurger } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom'; 
import "../../styles/dashCampCSS/Tabar.css"; 

const Tabar = ({ activeTab, onTabChange }) => {
    const tabs = [
        { name: 'Overview', icon: faChartLine, path:'/OverviewCampaign' },
        { name: 'Participants', icon: faUsers, path: '/ParticipantCampaign' },
        { name: 'Rewards', icon: faGift, path: '/CampaignReward' },
        { name: 'Rewards Inventory', icon: faBurger, path: '/InventoryCampaign' },
        { name: 'Playing Points', icon: faCoins, path: '/PlayPointCampaign' },
        { name: 'Entry Channels', icon: faSignInAlt, path: '/EntryCampaign' },
        { name: 'Analytics', icon: faChartPie, path: '/AnalyticsCampaign' },
    ];

    return (
        <div className="tab-bar">
            {tabs.map((tab, index) => (
                <Link
                    key={index}
                    to={tab.path}
                    className={`tab ${activeTab === tab.name ? 'active' : ''}`}
                    onClick={() => {
                        onTabChange(tab.name);
                    }}
                >
                    <FontAwesomeIcon icon={tab.icon} style={{ marginRight: '5px' }} />
                    {tab.name}
                </Link>
            ))}
        </div>
    );
};

export default Tabar;