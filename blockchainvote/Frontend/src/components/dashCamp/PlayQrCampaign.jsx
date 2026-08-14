//code statisque
// import React, { useState } from 'react';
// import "../../styles/dashCampCSS/PlayQrCampaign.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faTrash, faTimes, faRecycle } from '@fortawesome/free-solid-svg-icons';
// import QRCode from 'react-qr-code'; // importation de la bibliothèque pour les QRcode : react-qr-code

// const PlayQrCampaign = ({ onAddRewardClick }) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [selectedReward, setSelectedReward] = useState(null);
//     const [notification, setNotification] = useState(false);
//     const [qrCodeValue, setQrCodeValue] = useState("v112dK0h9qtsjgdoukwrnj");

//     const handleRegenerate = () => {
//         const newValue = Math.random().toString(36).substring(2, 15);
//         setQrCodeValue(newValue);
//     };

//     const closeModal = () => {
//         setIsModalOpen(false);
//         setSelectedReward(null);
//     };

//     const handleAddNew = () => {
//         setNotification(true);
//         // setTimeout(() => {
//         //     setNotification(false);
//         // }, 3000); //le temps pour disparaitre seul
//         closeModal();
//     };

//     return (
//         <div className="PlayQrCampaign">
//             <div className="PlayQr-header">
//                 <div>
//                     <h1 className="PlayQrtitle">Playing Points</h1>
//                 </div>
//                 <button className="create-button" onClick={() => setIsModalOpen(true)}>+ Add Playing Point</button>
//             </div>

//             {/* Notification */}
//             {notification && (
//                 <div style={{ marginRight: '25%' }} className="notification">
//                     <span className="notification-icon">&#10003;</span>
//                     <span className="notification-message">The reward details have been updated and saved.</span>
//                     <button style={{ backgroundColor: 'transparent' }} className="notification-close" onClick={() => setNotification(false)}>×</button>
//                 </div>
//             )}

//             {/* Modal */}
//             {isModalOpen && (
//                 <div className="modal">
//                     <div style={{width:'50%', height:'40%'}} className="modal-content">
//                         <div className="modal-header">
//                             <h2>Add Playing Point</h2>
//                             <button style={{ backgroundColor: 'transparent' }} className="close-button" onClick={closeModal}>
//                                 <FontAwesomeIcon icon={faTimes} />
//                             </button>
//                         </div>
//                         <p style={{ marginTop: '2px' }}>Choose from the list below to add a new playing point. Your changes will be applied once you save.</p>

//                         <div style={{marginTop:'3%'}} className="adwards-form">
//                             <div style={{ marginTop: '-10px' }} className="adwards-group">
//                                 <label style={{ marginLeft: '10px' }} className="lab" htmlFor="frequency">Name<span className="required">*</span></label>
//                                 <select style={{ borderRadius: '8px', marginLeft: '10px' }} id="frequency" required>
//                                     <option value="daily">Grand China Mall</option>
//                                     <option value="weekly">XXX</option>
//                                     <option value="monthly">YYY</option>
//                                 </select>
//                             </div>
//                             <div className="qr-code-container" style={{ marginTop: '20px' }}>
//                                 <label style={{ marginLeft: '2px' }} className="lab" htmlFor="qrCode">QR Code<span className="required">*</span></label>
//                                 <div className="qr-input-wrapper">
//                                     <input
//                                         type="text"
//                                         className="qr-code-input"
//                                         value={qrCodeValue}
//                                         readOnly
//                                     />
//                                     <button style={{backgroundColor:'transparent'}}  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#a9c3dfff'} /* Couleur au survol */ className="regenerate-button" onClick={handleRegenerate}>
//                                         <FontAwesomeIcon icon={faRecycle} className="recycle-icon" />
//                                         Regenerate
//                                     </button>
//                                 </div>
//                                 {/* <QRCode value={qrCodeValue} size={128} style={{ marginTop: '10px' }} /> */}
//                             </div>
//                         </div>

//                         <div className="modal-actions">
//                             <button style={{ backgroundColor: '#c2c1c2ff',marginLeft:'15%'}} className="cancel-button" onClick={closeModal}>Cancel</button>
//                             <button style={{ backgroundColor: '#8821a1ff' }} type="submit" className="save-button" onClick={handleAddNew}>+ Add New</button>
//                         </div>
//                     </div>
//                 </div>
//             )}
                
//                 <div style={{ marginTop: '2%' }} className="end">
//                 <div className="campaign-details">
//                     <div className="PlayQrrewardbut">
//                         <h3 style={{ marginBottom: '-30px' }}>Playing Point #2</h3>
//                         <button style={{ fontSize: '20px', color: 'red' }} className="deleteButton">
//                             <FontAwesomeIcon icon={faTrash} />
//                         </button>
//                     </div>
//                     <div style={{ backgroundColor: '#ebe8e8ff', padding: '5px', borderRadius: '8px' }} className="str">
//                         <div className="detail-item">
//                             <strong style={{ marginLeft: '2%', color: 'black', marginTop: '5px' }}>Douala Grand Mall</strong>
//                             <span style={{ marginLeft: '2%', color: '#9e9d9dff' }}>Rond point aéroport,Douala,littoral*daily*active*{qrCodeValue}</span>
//                                 <QRCode value={qrCodeValue} size={64} style={{ float: 'right', marginLeft:'94%', marginTop:'-4%' }} />
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div style={{ marginTop: '2%' }} className="end">
//                 <div className="campaign-details">
//                     <div className="Inventoryrewardbut">
//                         <h3 style={{ marginBottom: '-30px' }}>Playing Point #1</h3>
//                         <button style={{ fontSize: '20px', color: 'red' }} className="deleteButton">
//                             <FontAwesomeIcon icon={faTrash} />
//                         </button>
//                     </div>
//                     <div style={{ backgroundColor: '#ebe8e8ff', padding: '5px', borderRadius: '8px' }} className="str">
//                         <div className="detail-item">
//                             <strong style={{ marginLeft: '2%', color: 'black', marginTop: '5px' }}>Douala Grand Mall</strong>
//                             <span style={{ marginLeft: '2%', color: '#9e9d9dff' }}>Rond point aéroport,Douala,littoral*daily*active*{qrCodeValue}</span>
//                                 <QRCode value={qrCodeValue} size={64} style={{ float: 'right', marginLeft:'94%', marginTop:'-4%' }} />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default PlayQrCampaign;




















//code dynamique
import React, { useState } from 'react';
import "../../styles/dashCampCSS/PlayQrCampaign.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faTimes, faRecycle } from '@fortawesome/free-solid-svg-icons';
import QRCode from 'react-qr-code';

const PlayQrCampaign = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [notification, setNotification] = useState(false);
    const [qrCodeValue, setQrCodeValue] = useState("v112dK0h9qtsjgdoukwrnj");
    const [playingPoints, setPlayingPoints] = useState([{ id: 1, name: "Douala Grand Mall", qrCode: qrCodeValue }]);

    const handleRegenerate = () => {
        const newValue = Math.random().toString(36).substring(2, 15);
        setQrCodeValue(newValue);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleAddNew = () => {
        const newPoint = {
            id: playingPoints.length + 1, // ID unique basé sur la longueur du tableau
            name: "Douala Grand Mall", // Nom par défaut, pouvant etre modifier
            qrCode: qrCodeValue
        };
        setPlayingPoints([...playingPoints, newPoint]); // Ajout du nouveau point
        setNotification(true);
        closeModal();
    };

    return (
        <div className="PlayQrCampaign">
            <div className="PlayQr-header">
                <h1 className="PlayQrtitle">Playing Points</h1>
                <button className="create-button" onClick={() => setIsModalOpen(true)}>+ Add Playing Point</button>
            </div>

            {/* Notification */}
            {notification && (
                <div style={{ marginRight: '25%' }} className="notification">
                    <span className="notification-icon">&#10003;</span>
                    <span className="notification-message">The reward details have been updated and saved.</span>
                    <button style={{ backgroundColor: 'transparent' }} className="notification-close" onClick={() => setNotification(false)}>×</button>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="modal">
                    <div style={{ width: '50%', height: '40%' }} className="modal-content">
                        <div className="modal-header">
                            <h2>Add Playing Point</h2>
                            <button style={{ backgroundColor: 'transparent' }} className="close-button" onClick={closeModal}>
                                <FontAwesomeIcon icon={faTimes} />
                            </button>
                        </div>
                        <p style={{ marginTop: '2px' }}>Choose from the list below to add a new playing point. Your changes will be applied once you save.</p>

                        <div style={{ marginTop: '3%' }} className="adwards-form">
                            <div style={{ marginTop: '-10px' }} className="adwards-group">
                                <label style={{ marginLeft: '10px' }} className="lab" htmlFor="frequency">Name<span className="required">*</span></label>
                                <select style={{ borderRadius: '8px', marginLeft: '10px' }} id="frequency" required>
                                    <option value="daily">Grand China Mall</option>
                                    <option value="weekly">XXX</option>
                                    <option value="monthly">YYY</option>
                                </select>
                            </div>
                            <div className="qr-code-container" style={{ marginTop: '20px' }}>
                                <label style={{ marginLeft: '2px' }} className="lab" htmlFor="qrCode">QR Code<span className="required">*</span></label>
                                <div className="qr-input-wrapper">
                                    <input
                                        type="text"
                                        className="qr-code-input"
                                        value={qrCodeValue}
                                        readOnly
                                    />
                                    <button style={{ backgroundColor: 'transparent' }} className="regenerate-button" onClick={handleRegenerate}>
                                        <FontAwesomeIcon icon={faRecycle} className="recycle-icon" />
                                        Regenerate
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button style={{ backgroundColor: '#c2c1c2ff', marginLeft: '15%' }} className="cancel-button" onClick={closeModal}>Cancel</button>
                            <button style={{ backgroundColor: '#8821a1ff' }} className="save-button" onClick={handleAddNew}>+ Add New</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Afficher les points jouables */}
            {playingPoints.map((point) => (
                <div key={point.id} style={{ marginTop: '2%' }} className="end">
                    <div className="campaign-details">
                        <div className="PlayQrrewardbut">
                            <h3 style={{ marginBottom: '-30px' }}>Playing Point #{point.id}</h3>
                            <button style={{ fontSize: '20px', color: 'red' }} className="deleteButton">
                                <FontAwesomeIcon icon={faTrash} />
                            </button>
                        </div>
                        <div style={{ backgroundColor: '#ebe8e8ff', padding: '5px', borderRadius: '8px' }} className="str">
                            <div className="detail-item">
                                <strong style={{ marginLeft: '2%', color: 'black', marginTop: '5px' }}>{point.name}</strong>
                                <span style={{ marginLeft: '2%', color: '#9e9d9dff' }}>Rond point aéroport, Douala, littoral * daily * active * {point.qrCode}</span>
                                <QRCode value={point.qrCode} size={64} style={{ float: 'right', marginLeft: '94%', marginTop: '-4%' }} />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PlayQrCampaign;

