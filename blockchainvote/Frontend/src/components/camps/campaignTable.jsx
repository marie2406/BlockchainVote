import React, { useState } from 'react';
import '../../styles/campsCSS/campaignTable.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faClock, faCheck, faEye, faEdit, faClone, faPowerOff, faTrash, faDownload, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const CampaignTable = ({ searchTerm, statusFilter, startDate, endDate }) => {
    const [activeIndex, setActiveIndex] = useState(null);
    const [selectedCampaigns, setSelectedCampaigns] = useState([]);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isChangeStatusDialogOpen, setIsChangeStatusDialogOpen] = useState(false);
    const [newStatus, setNewStatus] = useState('');
    const navigate = useNavigate();

    const campaigns = [
        {
            name: "Summer Product Launch",
            status: "Active",
            startDate: "2024-05-01",
            endDate: "2024-05-03",
            budget: "$16,000",
            participants: 2847,
            engagement: "8.6%",
        },
        {
            name: "Holiday Giveaway Campaign",
            status: "Scheduled",
            startDate: "2024-01-02",
            endDate: "2024-01-04",
            budget: "$8,500",
            participants: 0,
            engagement: "0%",
        },
        {
            name: "Brand Awareness Drive",
            status: "Ended",
            startDate: "2023-01-11",
            endDate: "2023-03-11",
            budget: "$10,000",
            participants: 5634,
            engagement: "12%",
        },
    ];

    const filteredCampaigns = campaigns.filter((campaign) => {
        const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All Status' || campaign.status === statusFilter;

        const campaignStartDate = new Date(campaign.startDate);
        const campaignEndDate = new Date(campaign.endDate);

        const startDateValid = startDate ? campaignStartDate >= new Date(startDate) : true;
        const endDateValid = endDate ? campaignEndDate <= new Date(endDate) : true;

        return matchesSearch && matchesStatus && startDateValid && endDateValid;
    });

    const handleActionsClick = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const handleSelectAll = (event) => {
        if (event.target.checked) {
            setSelectedCampaigns(filteredCampaigns.map((_, index) => index));
            setNewStatus(campaigns[0].status); // Récupérer le statut de la première campagne
        } else {
            setSelectedCampaigns([]);
            setNewStatus(''); // Réinitialiser le statut lorsque tout est désélectionné
        }
    };

    const handleSelectCampaign = (index) => {
        const selected = selectedCampaigns.includes(index);
        let updatedSelectedCampaigns;

        if (selected) {
            updatedSelectedCampaigns = selectedCampaigns.filter((i) => i !== index);
        } else {
            updatedSelectedCampaigns = [...selectedCampaigns, index];
        }

        setSelectedCampaigns(updatedSelectedCampaigns);

        // Si une campagne est sélectionnée, récupérer son statut
        if (!selected) {
            setNewStatus(campaigns[index].status);
        } else if (updatedSelectedCampaigns.length === 0) {
            setNewStatus('');
        }
    };

    const handleExportSelected = () => {
        console.log('Exporting campaigns:', selectedCampaigns);
    };

    const openDeleteDialog = () => {
        setIsDeleteDialogOpen(true);
    };

    const closeDeleteDialog = () => {
        setIsDeleteDialogOpen(false);
    };

    const confirmDeleteCampaigns = () => {
        console.log('Deleting campaigns:', selectedCampaigns);
        setSelectedCampaigns([]);
        closeDeleteDialog();
    };

    const openChangeStatusDialog = () => {
        if (selectedCampaigns.length > 0) {
            const firstSelectedCampaign = selectedCampaigns[0];
            setNewStatus(campaigns[firstSelectedCampaign].status); // Récupérer le statut de la première campagne sélectionnée
        }
        setIsChangeStatusDialogOpen(true);
    };

    const closeChangeStatusDialog = () => {
        setIsChangeStatusDialogOpen(false);
        setNewStatus('');
    };

    const updateCampaignStatus = () => {
        selectedCampaigns.forEach(index => {
            campaigns[index].status = newStatus; // Mettre à jour le statut
        });
        closeChangeStatusDialog();
    };

    const handleEditCampaign = (campaignName) => {
        navigate(`/edit-campaign/${campaignName}`); // l'URL de la route
    };
    const handleViewDetails = (campaignName) => {
        navigate(`/dash-campaign/${campaignName}`); // l'URL de la route
    };

    const selectedCount = selectedCampaigns.length;

    return (
        <div>
            {selectedCount > 0 && (
                <div className="selection-summary">
                    <span>{selectedCount} campaign{selectedCount > 1 ? 's' : ''} selected</span>
                    <button onClick={handleExportSelected} style={{ color: 'blue' }}>
                        <FontAwesomeIcon icon={faDownload} style={{ marginRight: '5px' }} />
                        Export Selected
                    </button>
                    <button onClick={openChangeStatusDialog} style={{ color: 'blue' }}>
                        <FontAwesomeIcon icon={faEdit} style={{ marginRight: '5px' }} />
                        Change Status
                    </button>
                    <button onClick={openDeleteDialog} style={{ color: 'red', marginLeft: '10px' }}>
                        <FontAwesomeIcon icon={faTrash} style={{ marginRight: '5px' }} />
                        Delete Selected
                    </button>
                </div>
            )}

            {isChangeStatusDialogOpen && (
                <div className="dialog">
                    <div className="dialog-content">
                        <h3>Change Campaign Status</h3>
                        <p>New Status for {selectedCount} selected campaign(s)</p>
                        <input
                            type="text"
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                            style={{
                                width: '90%',  // Largeur de l'input
                                padding: '5px',  // Rembourrage interne
                                border: '1px solid #ced4da',  // Couleur de la bordure
                                borderRadius: '4px',  // Coins arrondis
                                fontSize: '14px',  // Taille de police
                                color: '#495057',  // Couleur du texte
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#6c63ff'}  // Couleur de la bordure au focus
                            onBlur={(e) => e.target.style.borderColor = '#ced4da'}  // Rétablit la couleur de la bordure
                        />
                        <div className="dialog-actions">
                            <button onClick={closeChangeStatusDialog} style={{ marginLeft: '180px', backgroundColor: '#a19d9dff' }}>Cancel</button>
                            <button onClick={updateCampaignStatus}>Update Status</button>
                        </div>
                    </div>
                </div>
            )}

            {isDeleteDialogOpen && (
                <div className="dialog">
                    <div className="dialog-content">
                        <h3 style={{ display: 'flex', alignItems: 'center' }}>
                            <span style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                backgroundColor: '#f8d7da', // couleur de fond
                                border: '2px solid red', // contour rouge
                                marginRight: '8px'
                            }}>
                                <FontAwesomeIcon icon={faExclamationTriangle} style={{ color: 'red' }} />
                            </span>
                            Delete Multiple Campaigns
                        </h3>
                        <p>Are you sure you want to delete {selectedCount} selected campaign(s)? This action cannot be undone.</p>
                        <div className="dialog-actions">
                            <button onClick={closeDeleteDialog} style={{ marginLeft: '150px', backgroundColor: '#a19d9dff' }}>Cancel</button>
                            <button onClick={confirmDeleteCampaigns} style={{ backgroundColor: '#ec3030ff' }}>Delete Campaigns</button>
                        </div>
                    </div>
                </div>
            )}

            <table className="campaign-table">
                <thead>
                    <tr>
                        <th>
                            <input
                                type="checkbox"
                                onChange={handleSelectAll}
                                checked={selectedCampaigns.length === filteredCampaigns.length && filteredCampaigns.length > 0}
                            />
                        </th>
                        <th>Campaign Name</th>
                        <th>Status</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Budget</th>
                        <th>Performance</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCampaigns.map((campaign, index) => (
                        <tr key={index}>
                            <td>
                                <input
                                    type="checkbox"
                                    checked={selectedCampaigns.includes(index)}
                                    onChange={() => handleSelectCampaign(index)}
                                />
                            </td>
                            <td className="campaign-name">{campaign.name}</td>
                            <td className={`campaign-status ${campaign.status.toLowerCase()}`}>
                                <span style={{ marginLeft: '10px' }}>
                                    {campaign.status === "Active" && <FontAwesomeIcon icon={faPlay} style={{ color: '#4caf50', marginRight: '5px' }} />}
                                    {campaign.status === "Scheduled" && <FontAwesomeIcon icon={faClock} style={{ color: '#2196f3', marginRight: '5px' }} />}
                                    {campaign.status === "Ended" && <FontAwesomeIcon icon={faCheck} style={{ color: '#030101ff', marginRight: '5px' }} />}
                                </span>
                                <span>{campaign.status}</span>
                            </td>
                            <td className="campaign-dates">{campaign.startDate}</td>
                            <td className="campaign-dates">{campaign.endDate}</td>
                            <td className="campaign-budget">{campaign.budget}</td>
                            <td className="campaign-participants">{campaign.participants} participants<br />{campaign.engagement} engagement</td>
                            <td className="actions">
                                <span onClick={() => handleActionsClick(index)} style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    color: '#9e9e9e',
                                    cursor: 'pointer'
                                }}>
                                    <span style={{ margin: '1px' }}>.</span>
                                    <span style={{ margin: '1px' }}>.</span>
                                    <span style={{ margin: '1px' }}>.</span>
                                </span>
                                <div className='carte'>
                                    {activeIndex === index && (
                                        <div className="action-menu">
                                            <span onClick={() => handleViewDetails(campaign.name)}>
                                                <FontAwesomeIcon icon={faEye} style={{ marginRight: '8px' }} />
                                                View Details
                                            </span>
                                            <span onClick={() => handleEditCampaign(campaign.name)}>
                                                <FontAwesomeIcon icon={faEdit} style={{ marginRight: '8px' }} />
                                                Edit Campaign
                                            </span>
                                            <span onClick={() => {/* Duplicate Campaign logic */ }}>
                                                <FontAwesomeIcon icon={faClone} style={{ marginRight: '8px' }} />
                                                Duplicate Campaign
                                            </span>
                                            <span onClick={() => {/* Deactivate logic */ }}>
                                                <FontAwesomeIcon icon={faPowerOff} style={{ marginRight: '8px' }} />
                                                Deactivate
                                            </span>
                                            <span onClick={() => {/* Delete Campaign logic */ }} style={{ color: 'red', fontWeight: 'bold' }}>
                                                <FontAwesomeIcon icon={faTrash} style={{ marginRight: '8px' }} />
                                                Delete Campaign
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CampaignTable;