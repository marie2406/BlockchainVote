import React from 'react';
import { useNavigate } from 'react-router-dom'; //pour rediriger la navigation vers le login

const Home = () => {
  const navigate = useNavigate();

  const handleParticipate = () => {
    navigate('/login');
  };

  return (
    <div>
      <h1>Bienvenue sur BlocVote</h1>
      <p>Pour la gestion des elections !</p>
      <button onClick={handleParticipate}>Participer à l'election</button>
    </div>
  );
};

export default Home;