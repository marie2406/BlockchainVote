import React, { useState } from 'react';
import '../../styles/campsCSS/filtre.css';

const Flitre = ({ onFilterChange, onSearchChange, startDate, setStartDate, endDate, setEndDate }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [status, setStatus] = useState('All Status');

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        onSearchChange(event.target.value);
    };

    const handleStatusChange = (event) => {
        setStatus(event.target.value);
        onFilterChange(event.target.value);
    };

    const handleClearFilters = () => {
        setSearchTerm('');
        setStatus('All Status');
        setStartDate('');
        setEndDate('');
        onSearchChange('');
        onFilterChange('All Status');
    };

    return (
        <div className='allfiltre'>
            <div className="header">
                <h1 className="titre">Filters & Search</h1>
                <button className="lien" onClick={handleClearFilters}>Clear all filters</button>
            </div>
            <div className="filters">
                <div className="filter">
                    <input 
                        type="text" 
                        placeholder="Search campaigns..." 
                        value={searchTerm}
                        onChange={handleSearchChange} 
                    />
                </div>
                <div className="filter">
                    <select value={status} onChange={handleStatusChange}>
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Scheduled</option>
                        <option>Ended</option>
                    </select>
                </div>
                <div className="filter date-filter">
                    <input 
                        type="date" 
                        value={startDate} 
                        onChange={(e) => setStartDate(e.target.value)} 
                    />
                </div>
                <div className="filter date-filter">
                    <input 
                        type="date" 
                        value={endDate} 
                        onChange={(e) => setEndDate(e.target.value)} 
                    />
                </div>
            </div>
        </div>
    );
};

export default Flitre;