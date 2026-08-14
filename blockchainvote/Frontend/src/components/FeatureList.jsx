import React from "react";
import '../styles/featureList.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const features = [

];

const FeatureListWithSidebar = () => (
  <div className="feature-list">

    {/* <aside className="sidebar">
      <h4><img src="src/assets/sound.png" alt="img" /> CMP</h4>
    </aside> */}
    <span className="logo">
      <i className="fas fa-bullhorn"></i> BLOCVOTE
    </span>
    {/* <div className="bureau"> <img src="src/assets/team.png" alt=" imag" /></div> */}
    <span className="bureau">
      <i className="fas fa-users"></i>
    </span>
    <div className="compaign">

      <h3 className="campaign-title">Donnez une chance a un candidat de gagner!!</h3>
      <h5 className="campaign-description">
        Blocvote avec assurance!<br />Faites le simplement avec verificatio et fiabilite
      </h5>

    </div>


    <div className="space-y-4 mt-8">
      {features.map((f, i) => (
        <div key={i} className="feature-item">
          <div className="flex-shrink-0">{f.icon}</div>
          <div>
            <div className="font-semibold text-white feature-title">{f.title}</div> {/* Ajoutez la classe ici */}
            <div className="text-gray-200 text-sm">{f.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default FeatureListWithSidebar;

