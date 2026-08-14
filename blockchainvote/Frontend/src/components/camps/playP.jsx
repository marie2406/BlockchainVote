import React, { useState } from 'react'; // Importer useState
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faRecycle } from '@fortawesome/free-solid-svg-icons';
import "../../styles/campsCSS/Playing.css"; 

const PlayP = () => {
    const [qrCodeValue, setQrCodeValue] = useState("v112dK0h9qtsjgdoukwrnj"); // Valeur par défaut du code QR

    const handleRegenerate = () => {
        const newValue = Math.random().toString(36).substring(2, 15); // Exemple de nouvelle valeur
        setQrCodeValue(newValue);
    };

    return (
        <div className="adwards-contain">
            <div className="rewardshead">
                <h1 style={{ fontSize: '20px' }} className="title">Playing Point</h1>
                <button className="create-button">+ Add Playing Point</button>
            </div>
            <div className="global">
                <div className="rewardbut">
                    <h2 style={{ fontSize: '20px' }} className="adwards-title">Playing Point #1</h2>
                    <button style={{ fontSize: '20px' }} className="delete-button">
                        <FontAwesomeIcon icon={faTrash} />  
                    </button>
                </div>
                <div className="adwards-form">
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
                            <button className="regenerate-button" onClick={handleRegenerate}>
                                <FontAwesomeIcon icon={faRecycle} className="recycle-icon" />
                                Regenerate
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="global">
                <div className="rewardbut">
                    <h2 style={{ fontSize: '20px' }} className="adwards-title">Playing Point #2</h2>
                    <button style={{ fontSize: '20px' }} className="delete-button">
                        <FontAwesomeIcon icon={faTrash} />  
                    </button>
                </div>
                <div className="adwards-form">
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
                            <button className="regenerate-button" onClick={handleRegenerate}>
                                <FontAwesomeIcon icon={faRecycle} className="recycle-icon" />
                                Regenerate
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayP;