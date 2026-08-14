
// import React from 'react';
// import "../../styles/dashCampCSS/InventoryReward.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faTrash,faPencil } from '@fortawesome/free-solid-svg-icons';

// const InventoryReward = ({ onAddRewardClick }) => {
//     return (
//         <div className="InventoryReward">
//             <div className="Inventory-header">
//                 <div>
//                     <h1 className="Inventorytitle">Rewards Inventory</h1>
//                 </div>
//                 <button className="create-button" onClick={onAddRewardClick}>+ Add Reward</button>
//             </div>
//             <div style={{marginTop:'2%'}} className="end">
//                 <div className="campaign-details">
//                     <div className="Inventoryrewardbut">
//                         <h3 style={{marginBottom:'-30px'}} >Reward #1</h3>
//                         <button style={{fontSize:'16px', marginRight:'-65%'}} className="EditButton">
//                             <FontAwesomeIcon icon={faPencil} /> 
//                         </button>
//                         <button style={{fontSize:'20px', color:'red'}} className="deleteButton">
//                             <FontAwesomeIcon icon={faTrash} />  
//                         </button>
//                     </div>
//                     <div style={{backgroundColor:'#ebe8e8ff',padding:'5px', borderRadius:'8px'}} className="str">
//                         <div className="detail-item">
//                             <strong style={{marginLeft:'2%', color:'black', marginTop:'5px'}}>XAF 1000 Airtime Credit </strong>
//                             <span style={{marginLeft:'2%', color:'#9e9d9dff'}} >Airtime*XAF 1,000*Qty:30*60% chance </span>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div style={{marginTop:'2%'}} className="end">
//                 <div className="campaign-details">
//                     <div className="Inventoryrewardbut">
//                         <h3 style={{marginBottom:'-30px'}} >Reward #2</h3>
//                         <button style={{fontSize:'16px', marginRight:'-65%'}} className="EditButton">
//                             <FontAwesomeIcon icon={faPencil} /> 
//                         </button>
//                         <button style={{fontSize:'20px', color:'red'}} className="deleteButton">
//                             <FontAwesomeIcon icon={faTrash} />  
//                         </button>
//                     </div>
//                     <div style={{backgroundColor:'#ebe8e8ff',padding:'5px', borderRadius:'8px'}} className="str">
//                         <div className="detail-item">
//                             <strong style={{marginLeft:'2%', color:'black', marginTop:'5px'}} >10 Cans of Heineken:</strong> 
//                             <span style={{marginLeft:'2%', color:'#9e9d9dff'}} >Physical gift*XAF 18,000*Qty:20*60% chance</span>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default InventoryReward;





















import React, { useState } from 'react';
import "../../styles/dashCampCSS/InventoryReward.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPencil, faTimes } from '@fortawesome/free-solid-svg-icons';

const InventoryReward = ({ onAddRewardClick }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedReward, setSelectedReward] = useState(null);
    const [notification, setNotification] = useState(false);

    const handleEditClick = (reward) => {
        setSelectedReward(reward);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedReward(null);
    };


    const handleSaveChanges = () => {
        // Logique pour sauvegarder les changements ici

        setNotification(true);
        // setTimeout(() => {
        //     setNotification(false);
        // }, 3000); // Masquer la notification après 3 secondes
        closeModal();
    };

    return (
        <div className="InventoryReward">
            <div className="Inventory-header">
                <div>
                    <h1 className="Inventorytitle">Rewards Inventory</h1>
                </div>
                <button className="create-button" onClick={onAddRewardClick}>+ Add Reward</button>
            </div>


             {/* Notification */}
            {notification && (
                <div style={{marginRight:'25%'}} className="notification">
                    <span className="notification-icon">&#10003;</span>
                    <span className="notification-message">The reward details have been updated and saved.</span>
                    <button style={{backgroundColor:'transparent'}}  className="notification-close" onClick={() => setNotification(false)}>×</button>
                </div>
            )}


            {/* Modal */}
            {isModalOpen && (
                <div className="modal">
                    <div style={{height:'65%'}} className="modal-content">
                        <div className="modal-header">
                            <h2>Edit Reward #{selectedReward}</h2>
                            <button style={{backgroundColor:'transparent'}} className="close-button" onClick={closeModal}>
                                <FontAwesomeIcon icon={faTimes} />
                            </button>
                        </div>
                        <p style={{marginTop:'2px'}}>Modify the details of this rewards. Your changes will be appiled once you save.</p>

                        <div className="reward-type">
                            <label style={{marginTop:'4%'}}>Reward Type</label>
                            <select style={{fontWeight:'bold', borderRadius:'12px'}} defaultValue="Airtime"         className="reward-select">
                                <option value="Airtime">Airtime</option>
                                <option value="Gift">Gift</option>
                                <option value="Cash">Cash</option>
                            </select>
                        </div>
                        <div style={{marginLeft:'-15px'}} className="reward-type">
                                <label style={{marginLeft:'2%'}}>Reward Name</label>
                                <input style={{width: '94%', marginLeft:'2%', borderRadius:'12px'}} type="text" placeholder="Summer Product Launch - Copy" required />
                            </div>

                            <div className="form-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div className="form-group" style={{ flex: 1, marginRight: '10px', marginLeft: '-2%' }}>
                                    <label style={{marginLeft:'4%',fontWeight: 'normal' }}>Value (XAF)</label>
                                    <input style={{ width: '92%', marginLeft:'4%', borderRadius:'12px' }} type="text" placeholder="1000" required />
                                </div>
                                <div className="form-group" style={{ flex: 1, marginRight: '0' }}>
                                    <label style={{fontWeight: 'normal' }}>Quantify</label>
                                    <input style={{ width: '92%',marginLeft:'-2%', borderRadius:'12px' }} type="text" placeholder="30" required />
                                </div>
                            </div>

                            <div style={{marginLeft:'-15px'}} className="reward-type">
                                <label style={{marginLeft:'2%'}}>Win Probability (%)</label>
                                <input style={{width: '94%', marginLeft:'2%', borderRadius:'12px'}} type="text" placeholder="60" required />
                            </div>
                            
                        <div className="modal-actions">
                            <button style={{backgroundColor:'#c2c1c2ff'}} className="cancel-button" onClick={closeModal}>Cancel</button>
                            <button style={{backgroundColor:'#8821a1ff'}} type="submit" className="save-button" onClick={handleSaveChanges}>Save Changes</button>
                        </div>
                    </div>
                </div>
            )}


            <div style={{ marginTop: '2%' }} className="end">
                <div className="campaign-details">
                    <div className="Inventoryrewardbut">
                        <h3 style={{ marginBottom: '-30px' }}>Reward #1</h3>
                        <button
                            style={{ fontSize: '16px', marginRight: '-65%' }}
                            className="EditButton"
                            onClick={() => handleEditClick(1)}
                        >
                            <FontAwesomeIcon icon={faPencil} />
                        </button>
                        <button style={{ fontSize: '20px', color: 'red' }} className="deleteButton">
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </div>
                    <div style={{ backgroundColor: '#ebe8e8ff', padding: '5px', borderRadius: '8px' }} className="str">
                        <div className="detail-item">
                            <strong style={{ marginLeft: '2%', color: 'black', marginTop: '5px' }}>XAF 1000 Airtime Credit </strong>
                            <span style={{ marginLeft: '2%', color: '#9e9d9dff' }}>Airtime*XAF 1,000*Qty:30*60% chance </span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '2%' }} className="end">
                <div className="campaign-details">
                    <div className="Inventoryrewardbut">
                        <h3 style={{ marginBottom: '-30px' }}>Reward #2</h3>
                        <button
                            style={{ fontSize: '16px', marginRight: '-65%' }}
                            className="EditButton"
                            onClick={() => handleEditClick(2)}
                        >
                            <FontAwesomeIcon icon={faPencil} />
                        </button>
                        <button style={{ fontSize: '20px', color: 'red' }} className="deleteButton">
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </div>
                    <div style={{ backgroundColor: '#ebe8e8ff', padding: '5px', borderRadius: '8px' }} className="str">
                        <div className="detail-item">
                            <strong style={{ marginLeft: '2%', color: 'black', marginTop: '5px' }}>10 Cans of Heineken:</strong>
                            <span style={{ marginLeft: '2%', color: '#9e9d9dff' }}>Physical gift*XAF 18,000*Qty:20*60% chance</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InventoryReward;