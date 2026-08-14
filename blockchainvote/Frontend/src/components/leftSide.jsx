import React from 'react';
import FeatureList from "./FeatureList";
import '../styles/LeftSide.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const LeftSide = () => {
  return (
    <div className="left-side">
      <div className="background-overlay" />
      <div className="content">
        <FeatureList />
      </div>
    </div>
  );
};

export default LeftSide;