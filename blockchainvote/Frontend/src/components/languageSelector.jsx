// import React from 'react';
// import { useTranslation } from 'react-i18next';

// const LanguageSelector = () => {
//   const { i18n } = useTranslation();

//   const handleChange = (event) => {
//   console.log('Changing language to:', event.target.value);
//   i18n.changeLanguage(event.target.value);
// };

//   return (
//     <select value={i18n.language} onChange={handleChange}>
//       <option value="en">English</option>
//       <option value="fr">Français</option>
//     </select>
//   );
// };

// export default LanguageSelector;

import React from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/LanguageSelector.css'; 

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  const handleChange = (lang) => {
    console.log('Changing language to:', lang);
    i18n.changeLanguage(lang);
  };

  return (
    <div className="language-selector">
      <span 
        className={`language-option ${i18n.language === 'en' ? 'active' : ''}`} 
        onClick={() => handleChange('en')}
      >
        EN
      </span>  
        |       
      <span 
        className={`language-option ${i18n.language === 'fr' ? 'active' : ''}`} 
        onClick={() => handleChange('fr')}
      >
        FR
      </span>
    </div>
  );
};

export default LanguageSelector;