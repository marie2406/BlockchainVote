import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import "../../styles/campsCSS/Playing.css"; 

const CRewards = () => {
    return (
        <div className="adwards-contain">
            <div className="rewardshead">
                    <div>
                        <h1 style={{fontSize:'20px'}} className="title">Campaign Rewards</h1>
                    </div>
                    <button  className="create-button">+ Add Reward</button>
                </div>
                <div className="global">
                <div className="rewardbut">
            <h2 style={{fontSize:'20px'}} className="adwards-title">Reward #1</h2>
            <button style={{fontSize:'20px'}} className="delete-button">
                <FontAwesomeIcon icon={faTrash} />  
            </button>
            </div>
            <div className="adwards-form">
                <div className="adwards-row">
                    <div className="adwards-group">
                        <label className="lab" htmlFor="frequency">Reward Type<span className="required">*</span></label>
                        <select style={{borderRadius:'8px'}} id="frequency" required>
                            <option value="daily">AirTime</option>
                            <option value="weekly">XXX</option>
                            <option value="monthly">YYY</option>
                        </select>
                    </div>
                    <div className="adwards-group">
                        <label className="lab" htmlFor="name">Reward Name <span className="required">*</span></label>
                        <input style={{width:'96%',borderRadius:'8px'}} type="text" id="name" required placeholder="XAF 1000 Airtime credit" />
                    </div>
                </div>

                <div className="adwards-row">
    <style>
        {`
            input[type="text3"], input[type="number"] {
                width: 100%; /* Prend toute la largeur */
                padding: 10px; /* Espace intérieur */
                border: 1px solid #ccc; /* Bordure grise */
                border-radius: 4px; /* Coins arrondis */
                font-size: 16px; /* Taille de la police */
                box-sizing: border-box; /* Inclut le padding et la bordure dans la largeur totale */
                transition: border-color 0.3s; /* Transition pour la bordure */
                margin: 0 -2px 10px; /* Ajuster l'espacement vertical, 10px en bas pour l'espacement entre les champs */
            }
            
        `}
    </style>
    
    <div className="adwards-group">
        <label className="lab-rew" htmlFor="value">
            Value (XAF) <span className="required">*</span>
        </label>
        <input type="text3" id="value" required placeholder="XAF" />
    </div>
    <div className="adwards-group">
        <label className="lab-rew" htmlFor="quantité">
            Quantity (%) <span className="required">*</span>
        </label>
        <input type="number" id="quantité" required placeholder="30" />
    </div>
</div>
<div className="adwards-row">
    <div className="adwards-group">
        <label style={{marginLeft:'47px'}} className="lab-rew" htmlFor="proba">Win probability (%) <span className="required">*</span></label>
        <input style={{borderRadius:'8px', marginLeft:'47px'}} type="number" id="proba" required placeholder="60" />
    </div>
</div>
</div>

</div>
    <div className="global">
        <div className="rewardbut">
            <h2 style={{fontSize:'20px'}} className="adwards-title">Reward #2</h2>
            <button style={{fontSize:'20px'}} className="delete-button">
                <FontAwesomeIcon icon={faTrash} />  
            </button>
        </div>
            <div className="adwards-form">
                <div className="adwards-row">
                    <div className="adwards-group">
                        <label className="lab" htmlFor="frequency">Reward Type<span className="required">*</span></label>
                        <select style={{borderRadius:'8px'}} id="frequency" required>
                            <option value="daily">Physical Gift</option>
                            <option value="weekly">XXX</option>
                            <option value="monthly">YYY</option>
                        </select>
                    </div>
                    <div className="adwards-group">
                        <label className="lab" htmlFor="name">Reward Name <span className="required">*</span></label>
                        <input style={{width:'96%',borderRadius:'8px'}} type="text" id="name" required placeholder="10 Cans of Heineken" />
                    </div>
                </div>

                <div className="adwards-row">
                    <div className="adwards-group">
                        <label className="lab-rew" htmlFor="value">Value (XAF) <span className="required">*</span></label>
                         <input style={{borderRadius:'8px'}} type="text3" id="value" required placeholder="18000" />
                    </div>
                <div className="adwards-group">
                    <label className="lab-rew" htmlFor="quantité">Quantity (%) <span className="required">*</span></label>
                    <input style={{borderRadius:'8px'}} type="number" id="quantité" required placeholder="20" />
                </div>
            </div>
    <div className="adwards-row">
        <div className="adwards-group">
            <label style={{marginLeft:'47px'}} className="lab-rew" htmlFor="proba">Win probability (%) <span className="required">*</span></label>
            <input style={{borderRadius:'8px', marginLeft:'47px'}} type="number" id="proba" required placeholder="60" />
        </div>
    </div>
</div>
    </div>
  </div>
    );
};

export default CRewards;









                {/* <div className="playing-row">
                    <div className="playing-group">
                        <label className="lab" htmlFor="address">Address <span className="required">*</span></label>
                        <input type="text" id="address" required placeholder="Rue Koloko Akwa" />
                    </div>
                    <div className="playing-group">
                        <label className="lab" htmlFor="city">City <span className="required">*</span></label>
                        <input type="text" id="city" required placeholder="Douala" />
                    </div>
                    <div className="playing-group">
                        <label className="lab" htmlFor="region">Region <span className="required">*</span></label>
                        <input type="text" id="region" required placeholder="Littoral" />
                    </div>
                </div>
                
                <div className="qr-code-container">
            <label className="lab" htmlFor="qrCode">QR Code</label>
            <div className="qr-code-input">
                <input type="text" id="qrCode" value="v1124bkh0qts-jgdocwirj" readOnly />
                <button className="regenerate-button">Regenerate</button>
            </div>
        </div>
                
                <div className="gps-coordinates-container">
            <label className="lab">GPS Coordinates (Optional)</label>
            <div className="coordinates-inputs">
                <input type="number" id="latitude" placeholder="Latitude" />
                <input type="number" id="longitude" placeholder="Longitude" />
            </div>
            <div className="status">
                <label className="lab" htmlFor="status">Status</label>
                <select id="status">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>
        </div> */}