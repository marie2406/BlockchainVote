import React, { useState, useEffect } from 'react';
import '../../styles/dashCSS/footerDash.css';

const FooterDash = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalResults = 100; // Exemple de total de résultats
  const resultsPerPage = 6;

  const totalPages = Math.ceil(totalResults / resultsPerPage);

  // Fonction pour simuler le chargement de nouvelles données
  const fetchData = (page) => {
    console.log(`Fetching data for page ${page}`);
    //  appeler l'API ou mettre à jour l'état ici
  };

  // Utiliser useEffect pour charger les données lorsque la page change
  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  return (
    <div className="footar">
      <div className="show-per-page">
        <label>Show</label>
        <select>
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="30">30</option>
        </select>
        <span>perpage</span>
      </div>
      <div className="results-info">
        Showing {(currentPage - 1) * resultsPerPage + 1} to {Math.min(currentPage * resultsPerPage, totalResults)} of {totalResults} results
      </div>
      <div className="pagination">
        <button 
          className="nav-button" 
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          &lt;
        </button>
        <span className="current-page">
          {currentPage}
        </span>
        <button 
          className="nav-button" 
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default FooterDash;