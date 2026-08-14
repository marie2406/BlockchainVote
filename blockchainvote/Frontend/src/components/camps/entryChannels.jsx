import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQrcode, faCode, faLink } from '@fortawesome/free-solid-svg-icons';
import "../../styles/campsCSS/EntryChannels.css"; 

const EntryChannels = () => {
    const [selectedChannel, setSelectedChannel] = useState(null);

    const handleCheckboxChange = (channelId) => {
        setSelectedChannel(selectedChannel === channelId ? null : channelId);
    };

    return (
        <div className="entry-channels-container">
            <div style={{ marginBottom: '15px' }} className="entry">
                <h2 style={{fontWeight:'bold'}} >Entry Channels</h2>
                <p style={{ marginTop: '1%', marginBottom: '2%' }}>Select at least one entry channel for your campaign</p>
            </div>
            <div className="channel-option">
                <input
                    type="checkbox"
                    id="qrCode"
                    checked={selectedChannel === 'qrCode'}
                    onChange={() => handleCheckboxChange('qrCode')}
                />
                <label htmlFor="qrCode">
                    <FontAwesomeIcon style={{ fontSize: '100px', color: 'black', marginTop: '-20px', fontWeight: 'normal' }} icon={faQrcode} className="icon" />
                    <strong style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '-5.5%', marginLeft: '6%' }}>QR Code</strong>
                    <p style={{ marginTop: '2%' }}>Allow users to participate by scanning QR codes at specific locations.</p>
                </label>
            </div>
            <div className="channel-option">
                <input
                    type="checkbox"
                    id="api"
                    checked={selectedChannel === 'api'}
                    onChange={() => handleCheckboxChange('api')}
                />
                <label htmlFor="api">
                    <FontAwesomeIcon style={{ fontSize: '100px', color: 'black', marginTop: '-20px', fontWeight: 'normal' }} icon={faCode} className="icon" />
                    <strong style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '-5.5%', marginLeft: '6%' }}>API</strong>
                    <p style={{ marginTop: '2%' }}>Integrate campaign participation through API endpoints.</p>
                </label>
            </div>
            <div className="channel-option">
                <input
                    type="checkbox"
                    id="deepLink"
                    checked={selectedChannel === 'deepLink'}
                    onChange={() => handleCheckboxChange('deepLink')}
                />
                <label htmlFor="deepLink">
                    <FontAwesomeIcon style={{ color: 'black', marginTop: '-20px', fontWeight: 'normal' }} icon={faLink} className="icon" />
                    <strong style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '-6%', marginLeft: '6%' }}>Deep Link</strong>
                    <p style={{ marginTop: '2%' }}>Enable participation through deep links in your mobile app.</p>
                </label>
            </div>
        </div>
    );
};

export default EntryChannels;


// .icon {
//     color: black; /* Couleur de l'icône */
//     font-size: 16px; /* Ajustez la taille ici */
//     margin-top: -20px; /* Ajustez l'espacement */
// }