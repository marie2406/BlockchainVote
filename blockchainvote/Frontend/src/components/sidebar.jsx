
// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link, useLocation } from 'react-router-dom';
// import '../styles/Sidebar.css';
// import '@fortawesome/fontawesome-free/css/all.min.css';

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const location = useLocation(); // Utiliser useLocation pour obtenir le chemin actuel
//   const [activeItem, setActiveItem] = useState('');

//   useEffect(() => {
//     // Met à jour l'élément actif en fonction du chemin
//     const pathMapping = {
//       '/dashboard': 'dashboard',
//       '/candidats': 'candidats',
//       '/elections': 'elections',
//       '/votants': 'votants',
//       '/settings': 'settings',
//       '/help': 'help',
//     };
//     setActiveItem(pathMapping[location.pathname] || 'dashboard'); // Défaut à 'dashboard' si aucun chemin ne correspond
//   }, [location.pathname]); // Met à jour lorsque le chemin change

//   const handleSignOut = () => {
//     localStorage.removeItem('token'); // Supprimez le token du localStorage
//     navigate('/login'); // Redirection vers la page de connexion
//   };

//   return (
//     <div className="sidebar">
//       <div className="sidebar-header">
//         <span className="emodji" style={{ color: '#000000ff' }}>
//           <i className="fas fa-bullhorn"></i> BLOCVOTE
//         </span>
//         <hr className="divider" />
//       </div>
//       <ul className="sidebar-menu">
//         <li className={`menu-item ${activeItem === 'dashboard' ? 'active' : ''}`}>
//           <Link
//             to="/dashboard"
//             className={activeItem === 'dashboard' ? 'active-link' : 'inactive-link'}
//           >
//             <i className="fas fa-th-large"></i> Votes
//           </Link>
//         </li>
//         <li className={`menu-item ${activeItem === 'candidats' ? 'active' : ''}`}>
//           <Link
//             to="/candidats"
//             className={activeItem === 'candidats' ? 'active-link' : 'inactive-link'}
//           >
//             <i className="fas fa-user"></i> Candidats
//           </Link>
//         </li>

//         <li className={`menu-item ${activeItem === 'elections' ? 'active' : ''}`}>
//           <Link
//             to="/elections"
//             className={activeItem === 'elections' ? 'active-link' : 'inactive-link'}
//           >
//             <i className="fas fa-bullhorn"></i> Élections
//           </Link>
//         </li>

//         <li className={`menu-item ${activeItem === 'votants' ? 'active' : ''}`}>
//           <Link
//             to="/votants"
//             className={activeItem === 'votants' ? 'active-link' : 'inactive-link'}
//           >
//             <i className="fas fa-users"></i> Votants
//           </Link>
//         </li>


//         <li className={`menu-item ${activeItem === 'settings' ? 'active' : ''}`}>
//           <Link
//             to="/settings"
//             className={activeItem === 'settings' ? 'active-link' : 'inactive-link'}
//           >
//             <i className="fas fa-cog"></i> Settings
//           </Link>
//         </li>
//         <li className={`menu-item ${activeItem === 'help' ? 'active' : ''}`}>
//           <Link
//             to="/help"
//             className={activeItem === 'help' ? 'active-link' : 'inactive-link'}
//           >
//             <i className="fas fa-question-circle"></i> Help
//           </Link>
//         </li>
//       </ul>
//       <div className="sidebar-footer">
//         <button className="sign-out" onClick={handleSignOut}>
//           <i className="fas fa-sign-out-alt"></i> Sign Out
//         </button>
//         <div className="user-info">
//           <div className="user-avatar">AVS</div>
//           <div className="user-details">
//             <div className="user-name">Election-Vote</div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;



import React, { useEffect, useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import '../styles/Sidebar.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeItem, setActiveItem] = useState('');
  const role = localStorage.getItem("role"); // <-- Récupération du rôle

  useEffect(() => {
    const pathMapping = {
      '/dashboard': 'dashboard',
      '/candidats': 'candidats',
      '/elections': 'elections',
      '/votants': 'votants',
      '/settings': 'settings',
      '/help': 'help',
    };

    setActiveItem(pathMapping[location.pathname] || 'dashboard');
  }, [location.pathname]);

  const handleSignOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role'); // on supprime aussi le rôle
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span className="emodji" style={{ color: '#000000ff' }}>
          <i className="fas fa-bullhorn"></i> BLOCVOTE
        </span>
        <hr className="divider" />
      </div>

      <ul className="sidebar-menu">

        {/* Visible pour admin ET user */}
        <li className={`menu-item ${activeItem === 'dashboard' ? 'active' : ''}`}>
          <Link to="/dashboard" className={activeItem === 'dashboard' ? 'active-link' : 'inactive-link'}>
            <i className="fas fa-th-large"></i> Votes
          </Link>
        </li>

        {/* ADMIN ONLY */}
        {role === "admin" && (
          <>
            <li className={`menu-item ${activeItem === 'candidats' ? 'active' : ''}`}>
              <Link to="/candidats" className={activeItem === 'candidats' ? 'active-link' : 'inactive-link'}>
                <i className="fas fa-user"></i> Candidats
              </Link>
            </li>

            <li className={`menu-item ${activeItem === 'elections' ? 'active' : ''}`}>
              <Link to="/elections" className={activeItem === 'elections' ? 'active-link' : 'inactive-link'}>
                <i className="fas fa-bullhorn"></i> Élections
              </Link>
            </li>

            <li className={`menu-item ${activeItem === 'votants' ? 'active' : ''}`}>
              <Link to="/votants" className={activeItem === 'votants' ? 'active-link' : 'inactive-link'}>
                <i className="fas fa-users"></i> Votants
              </Link>
            </li>
          </>
        )}

        {/* Visible pour admin ET user */}
        <li className={`menu-item ${activeItem === 'settings' ? 'active' : ''}`}>
          <Link to="/settings" className={activeItem === 'settings' ? 'active-link' : 'inactive-link'}>
            <i className="fas fa-cog"></i> Settings
          </Link>
        </li>

        <li className={`menu-item ${activeItem === 'help' ? 'active' : ''}`}>
          <Link to="/help" className={activeItem === 'help' ? 'active-link' : 'inactive-link'}>
            <i className="fas fa-question-circle"></i> Help
          </Link>
        </li>
      </ul>

      <div className="sidebar-footer">
        <button className="sign-out" onClick={handleSignOut}>
          <i className="fas fa-sign-out-alt"></i> Sign Out
        </button>

        <div className="user-info">
          <div className="user-avatar">AVS</div>
          <div className="user-details">
            <div className="user-name">Election-Vote</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
