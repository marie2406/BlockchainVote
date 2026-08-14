// import React from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faFileDownload, faClone, faPause, faArchive } from '@fortawesome/free-solid-svg-icons';
// import '../../styles/dashCampCSS/CampaignAction.css';

// const CampaignAction = () => {
//     return (
//         <div className="campaignAction-container">
//             <h2 style={{fontSize:'20px',marginBottom:'20px'}} className="campaignAction-title">Quick Actions</h2>
//             <div className="Cactions">
//                 <div className="Caction-item">
//                     <FontAwesomeIcon icon={faFileDownload} style={{color:'blue'}} className="Caction-icon" />
//                     <span>Export Data</span>
//                 </div>
//                 <div className="Caction-item">
//                     <FontAwesomeIcon icon={faClone} style={{color:'#b92cccff'}} className="Caction-icon" />
//                     <span>Clone Campaign</span>
//                 </div>
//                 <div className="Caction-item">
//                     <FontAwesomeIcon icon={faPause} style={{color:'#e67224ff'}} className="Caction-icon" />
//                     <span>Pause Campaign</span>
//                 </div>
//                 <div className="Caction-item">
//                     <FontAwesomeIcon icon={faArchive} className="Caction-icon" />
//                     <span>Archive</span>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default CampaignAction;






import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileDownload, faClone, faPause, faArchive, faTimes, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import '../../styles/dashCampCSS/CampaignAction.css';

const CampaignAction = () => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [isPauseModalOpen, setPauseModalOpen] = useState(false);
    const [isArchiveModalOpen, setArchiveModalOpen] = useState(false);

    const handleCloneClick = () => {
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
    };

    const handlePauseClick = () => {
        setPauseModalOpen(true);
    };

    const handleClosePauseModal = () => {
        setPauseModalOpen(false);
    };

    const handleConfirmPause = () => {
        // Logique pour mettre la campagne en pause
        console.log("Campaign paused.");
        handleClosePauseModal();
    };


    const handleArchiveClick = () => {
        setArchiveModalOpen(true); // Ouvre le modal d'archive
    };

    const handleCloseArchiveModal = () => {
        setArchiveModalOpen(false); // Ferme le modal d'archive
    };

    const handleConfirmArchive = () => {
        console.log("Campaign archived.");
        handleCloseArchiveModal(); // Ferme le modal après confirmation
    };

    return (
        <div className="campaignAction-container">
            <h2 style={{ fontSize: '20px', marginBottom: '20px' }} className="campaignAction-title">Quick Actions</h2>
            <div className="Cactions">
                <div className="Caction-item">
                    <FontAwesomeIcon icon={faFileDownload} style={{ color: 'blue' }} className="Caction-icon" />
                    <span>Export Data</span>
                </div>
                <div className="Caction-item" onClick={handleCloneClick}>
                    <FontAwesomeIcon icon={faClone} style={{ color: '#b92cccff' }} className="Caction-icon" />
                    <span>Clone Campaign</span>
                </div>
                <div className="Caction-item" onClick={handlePauseClick}>
                    <FontAwesomeIcon icon={faPause} style={{ color: '#e67224ff' }} className="Caction-icon" />
                    <span>Pause Campaign</span>
                </div>
                <div className="Caction-item" onClick={handleArchiveClick}>
                    <FontAwesomeIcon icon={faArchive} className="Caction-icon" />
                    <span>Archive</span>
                </div>
            </div>

            {isModalOpen && ( // Ajout du modal de clone
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Clone Campaign</h2>
                            <button style={{backgroundColor:'transparent'}} className="close-button" onClick={handleCloseModal}>
                                <FontAwesomeIcon icon={faTimes} />
                            </button>
                        </div>
                        <p style={{marginTop:'2px'}} >Create a copy of this campaign with customized settings. All configuration will be duplicated except for dates and budget allocation.</p>
                        <form>
                            <div style={{marginLeft:'-15px'}} className="form-group">
                                <label>Campaign Name</label>
                                <input style={{width: '145%'}} type="text" placeholder="Summer Product Launch - Copy" required />
                            </div>
                            <div className="form-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div className="form-group" style={{ flex: 1, marginRight: '10px', marginLeft: '-2%' }}>
                                    <label>Start Date</label>
                                    <input style={{ width: '100%' }} type="date" required />
                                </div>
                                <div className="form-group" style={{ flex: 1, marginRight: '0' }}>
                                    <label>End Date</label>
                                    <input style={{ width: '100%' }} type="date" required />
                                </div>
                            </div>
                            <div style={{marginLeft:'-15px'}} className="form-group">
                                <label>Budget Allocation</label>
                                <input style={{marginLeft:'2px', width:'152%'}} type="number" placeholder="15000" required />
                            </div>
                            <div style={{marginLeft:'-15px'}} className="form-group">
                                <label>Campaign Description</label>
                                <textarea style={{width:'152%',marginLeft:'2px', height:'100px'}} placeholder="Launch campaign for new summer collection with influencer partnerships and social media integration across multiple plateforms." required />
                            </div>

                            <div className="settings">
                                <div className="settings-header">
                                    <FontAwesomeIcon style={{marginTop:'-6%'}} icon={faInfoCircle} className="info-icon" />
                                    <h3 style={{marginTop:'-6%'}} >Settings to be Copied</h3>
                                </div>
                                <ul style={{marginTop: '-5%'}}>
                                    <li> All reward types and probabilities</li>
                                    <li> Target audience demographics</li>
                                    <li> Playing points configuration</li>
                                    <li> Campaign rules and restrictions</li>
                                </ul>
                            </div>

                            <div style={{marginTop:'3%'}} className="modal-buttons">
                                <button style={{backgroundColor:'#c2c1c2ff'}} type="button" className="cancel-button" onClick={handleCloseModal}>Cancel</button>
                                <button style={{backgroundColor:'#8821a1ff'}} type="submit" className="create-button">Create Clone</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isPauseModalOpen && ( // Ajout du modal de pause
                <div className="modal-overlay">
                    <div style={{width:'25%',height:'20%'}} className="modal-content pause-modal">
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', marginTop:'-5%' }}>
                        <div className="icircle">
                                <FontAwesomeIcon icon={faPause} style={{ color: 'orange', fontSize: '14px' }} />
                            </div>
                        <h2 style={{marginBottom:'5%',fontWeight:'bold', marginTop:'5%'}}>Pause Campaign</h2>
                        </div>
                        <p>Are you sure you want to pause this campaign? Pausing will stop all current activities and participant interactions.</p>
                        <div style={{marginLeft:'35%'}} className="modal-buttons">
                            <button style={{backgroundColor:'#cac9c8ff'}} type="button" className="cancel-button" onClick={handleClosePauseModal}>Cancel</button>
                            <button style={{backgroundColor:'#f58b13ff'}} type="button" className="confirm-button" onClick={handleConfirmPause}>Confirm Pause</button>
                        </div>
                    </div>
                </div>
            )}

            {isArchiveModalOpen && ( // Ajout du modal d'archive
                <div className="modal-overlay">
                    <div style={{width:'25%',height:'20%'}} className="modal-content archive-modal">
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', marginTop:'-5%' }}>
                            <div className="icircle">
                                <FontAwesomeIcon icon={faArchive} style={{ color: 'orange', fontSize: '14px' }} />
                            </div>
                            <h2 style={{marginBottom:'5%',fontWeight:'bold', marginTop:'5%'}}>Archive Campaign</h2>
                        </div>
                        <p>Are you sure you want to archive this campaign? Archiving campaigns can be restored later but will stop all current activities.</p>
                        <div style={{marginLeft:'35%'}} className="modal-buttons">
                            <button style={{backgroundColor:'#cac9c8ff'}} type="button" className="cancel-button" onClick={handleCloseArchiveModal}>Cancel</button>
                            <button style={{backgroundColor:'#f58b13ff'}} type="button" className="confirm-button" onClick={handleConfirmArchive}>Confirm Archive</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CampaignAction;
