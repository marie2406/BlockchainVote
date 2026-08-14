import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from './apiService'; 

// Création du contexte
const UserContext = createContext();

// Fournisseur de contexte
export const UserProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(localStorage.getItem('token') || null);
  const [userId, setUserId] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (userToken) {
          const response = await apiService.get('/user'); // Ajustez l'URL selon l'API
          setUserData(response.data);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false); // Mettre à jour l'état de chargement
      }
    };

    fetchUserData();
  }, [userToken]);

  const logout = () => {
    setUserToken(null);
    setUserId(null);
    setUserData(null);
    localStorage.removeItem('token'); // Supprimez le token du localStorage
  };

  return (
    <UserContext.Provider value={{ userToken, setUserToken, userId, setUserId, userData, loading, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Hook pour utiliser le contexte
export const useUser = () => {
  return useContext(UserContext);
};




// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import { UserProvider } from './userContext'; // Importez le UserProvider
// import Login from './Login'; // Importez votre composant de connexion
// import Dashboard from './Dashboard'; // Importez votre composant de tableau de bord
// import PrivateRoute from './PrivateRoute'; // Si vous avez une route privée

// const App = () => {
//   return (
//     <UserProvider>
//       <Router>
//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Route 
//             path="/dashboard" 
//             element={
//               <PrivateRoute>
//                 <Dashboard />
//               </PrivateRoute>
//             } 
//           />
//           {/* Ajoutez d'autres routes ici */}
//         </Routes>
//       </Router>
//     </UserProvider>
//   );
// };

// export default App;