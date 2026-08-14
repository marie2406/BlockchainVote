
import React, { useState } from 'react';
import Flitre from '../components/camps/filtre';
import FooterDash from '../components/camps/footerDash';
import CampaignTable from '../components/camps/campaignTable';
import Sidebar from '../components/sidebar';
import '../styles/Campaigns.css';

const Campaigns = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content"> {/* Ajout de cette classe */}
                <div className="header">
                    <div>
                        <h1 className="title">Campaign list</h1>
                        <p className="total-campaigns">6 campaigns total</p>
                    </div>
                    <button className="create-button">+ Create Campaign</button>
                </div>
                <Flitre
                    onFilterChange={setStatusFilter}
                    onSearchChange={setSearchTerm}
                    startDate={startDate}
                    setStartDate={setStartDate}
                    endDate={endDate}
                    setEndDate={setEndDate}
                />
                <CampaignTable
                    searchTerm={searchTerm}
                    statusFilter={statusFilter}
                    startDate={startDate}
                    endDate={endDate}
                />
                <FooterDash />
            </div>
        </div>
    );
};

export default Campaigns;


