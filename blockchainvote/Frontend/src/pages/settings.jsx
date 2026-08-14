// // src/pages/Settings.jsx

// import React, { useState } from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faUser, faLock, faBell } from '@fortawesome/free-solid-svg-icons';
// import '../styles/Settings.css';

// const Settings = () => {
//     const [profile, setProfile] = useState({ name: '', email: '' });
//     const [security, setSecurity] = useState({ password: '', confirmPassword: '' });
//     const [notifications, setNotifications] = useState(true);

//     const handleProfileChange = (e) => {
//         const { name, value } = e.target;
//         setProfile({ ...profile, [name]: value });
//     };

//     const handleSecurityChange = (e) => {
//         const { name, value } = e.target;
//         setSecurity({ ...security, [name]: value });
//     };

//     const handleNotificationsToggle = () => {
//         setNotifications(!notifications);
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         console.log("Profile updated:", profile);
//         console.log("Security updated:", security);
//         console.log("Notifications toggled:", notifications);
//     };

//     return (
//         <div className="settings">
//             <h1>Settings</h1>

//             <form onSubmit={handleSubmit}>
//                 {/* Profile Settings */}
//                 <section className="settings-section">
//                     <h2>
//                         <FontAwesomeIcon icon={faUser} /> Profile Settings
//                     </h2>
//                     <label>
//                         Name:
//                         <input
//                             type="text"
//                             name="name"
//                             value={profile.name}
//                             onChange={handleProfileChange}
//                             required
//                         />
//                     </label>
//                     <label>
//                         Email:
//                         <input
//                             type="email"
//                             name="email"
//                             value={profile.email}
//                             onChange={handleProfileChange}
//                             required
//                         />
//                     </label>
//                 </section>

//                 {/* Security Settings */}
//                 <section className="settings-section">
//                     <h2>
//                         <FontAwesomeIcon icon={faLock} /> Security Settings
//                     </h2>
//                     <label>
//                         Password:
//                         <input
//                             type="password"
//                             name="password"
//                             value={security.password}
//                             onChange={handleSecurityChange}
//                             required
//                         />
//                     </label>
//                     <label>
//                         Confirm Password:
//                         <input
//                             type="password"
//                             name="confirmPassword"
//                             value={security.confirmPassword}
//                             onChange={handleSecurityChange}
//                             required
//                         />
//                     </label>
//                 </section>

//                 {/* Notification Preferences */}
//                 <section className="settings-section">
//                     <h2>
//                         <FontAwesomeIcon icon={faBell} /> Notification Preferences
//                     </h2>
//                     <label>
//                         <input
//                             type="checkbox"
//                             checked={notifications}
//                             onChange={handleNotificationsToggle}
//                         />
//                         Enable Notifications
//                     </label>
//                 </section>

//                 <button type="submit">Save Changes</button>
//             </form>
//         </div>
//     );
// };

// export default Settings;


import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock, faBell } from '@fortawesome/free-solid-svg-icons';
import '../styles/Settings.css';

const Settings = () => {
    const [profile, setProfile] = useState({ name: '', email: '' });
    const [security, setSecurity] = useState({ password: '', confirmPassword: '' });
    const [notifications, setNotifications] = useState(true);

    const handleProfileChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSecurityChange = (e) => {
        setSecurity({ ...security, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Profile updated:", profile);
        console.log("Security updated:", security);
        console.log("Notifications:", notifications);
    };

    return (
        <div className="settings-wrapper">
            <div className="settings-page content-centered">
                <div className="settings-header">
                    <h1>⚙️ Settings</h1>
                    <p>Manage your profile, security and preferences.</p>
                </div>

                <form className="settings-form" onSubmit={handleSubmit}>

                    {/* Profile */}
                    <section className="settings-card">
                        <h2>
                            <FontAwesomeIcon icon={faUser} className="icon" />
                            Profile Information
                        </h2>

                        <div className="input-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleProfileChange}
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleProfileChange}
                                placeholder="email@example.com"
                                required
                            />
                        </div>
                    </section>

                    {/* Security */}
                    <section className="settings-card">
                        <h2>
                            <FontAwesomeIcon icon={faLock} className="icon" />
                            Security Settings
                        </h2>

                        <div className="input-group">
                            <label>New Password</label>
                            <input
                                type="password"
                                name="password"
                                value={security.password}
                                onChange={handleSecurityChange}
                                placeholder="Enter new password"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={security.confirmPassword}
                                onChange={handleSecurityChange}
                                placeholder="Confirm new password"
                                required
                            />
                        </div>
                    </section>

                    {/* Notifications */}
                    <section className="settings-card">
                        <h2>
                            <FontAwesomeIcon icon={faBell} className="icon" />
                            Notification Preferences
                        </h2>

                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={notifications}
                                onChange={() => setNotifications(!notifications)}
                            />
                            <span className="slider"></span>
                            <span className="toggle-label">Enable Notifications</span>
                        </label>
                    </section>

                    <button type="submit" className="save-btn">
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Settings;
