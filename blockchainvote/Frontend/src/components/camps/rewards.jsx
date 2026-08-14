// import React from 'react';
// import "../../styles/campsCSS/Rewards.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faLocationDot} from '@fortawesome/free-solid-svg-icons';

// const Rewards = () => {
//     return (
//         <div className="reward">
//         <div className="rewards-header">
//                     <div>
//                         <h1 className="title">Campaign Rewards</h1>
//                     </div>
//                     <button className="create-button">+ Add Reward</button>
//                 </div>
//         <div className="rewards-container">
//             <div className="icon" style={{ backgroundColor: '#fafdfdff', color:'#858686ff', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                         <FontAwesomeIcon icon={faLocationDot} />
//                       </div>
//             <div className="rewards-content">
//                 <p style={{fontWeight:'bold', fontSize:'15', color:'black'}}>No playing points added yet</p>
//                 <p>Add rewards that participants can win in your campaign.</p>
//                 <button className="add-reward-button">+ Add Your First Reward</button>
//             </div>
//         </div>
//         </div>
//     );
// };

// export default Rewards;







import React from 'react';
import "../../styles/campsCSS/Rewards.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';

const Rewards = ({ onAddRewardClick }) => {
    return (
        <div className="reward">
            <div className="rewards-header">
                <div>
                    <h1 className="title">Campaign Rewards</h1>
                </div>
                <button className="create-button" onClick={onAddRewardClick}>+ Add Reward</button>
            </div>
            <div className="rewards-container">
                <div className="icon" style={{ backgroundColor: '#fafdfdff', color: '#858686ff', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FontAwesomeIcon icon={faLocationDot} />
                </div>
                <div className="rewards-content">
                    <p style={{ fontWeight: 'bold', fontSize: '15', color: 'black' }}>No playing points added yet</p>
                    <p>Add rewards that participants can win in your campaign.</p>
                    <button className="add-reward-button" onClick={onAddRewardClick}>+ Add Your First Reward</button>
                </div>
            </div>
        </div>
    );
};

export default Rewards;