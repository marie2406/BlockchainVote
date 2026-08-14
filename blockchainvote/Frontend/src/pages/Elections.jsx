import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faFlagCheckered, faClock, faPlus } from "@fortawesome/free-solid-svg-icons";
import Modal from "react-modal";
import "../styles/Elections.css";

Modal.setAppElement('#root'); // Assurez-vous que le modal est accessible

const Elections = () => {
    const [elections, setElections] = useState([]);
    const [showFormModal, setShowFormModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [form, setForm] = useState({
        name: "",
        description: "",
        objectives: "",
        acceptanceCriteria: "",
        date: ""
    });
    const [editingId, setEditingId] = useState(null);
    const [selectedElection, setSelectedElection] = useState(null);

    useEffect(() => {
        setElections([
            { id: 1, name: "Élection Municipale", date: "2023-11-20", status: "À venir", description: "Description municipale", objectives: "Objectifs A", acceptanceCriteria: "Critères A" },
            { id: 2, name: "Élection Présidentielle", date: "2023-10-15", status: "Terminée", description: "Description présidentielle", objectives: "Objectifs B", acceptanceCriteria: "Critères B" },
        ]);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleCreateOrUpdateElection = (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        if (!form.name || !form.description || !form.objectives || !form.acceptanceCriteria || !form.date) {
            alert("Veuillez remplir tous les champs !");
            return;
        }

        const newElection = {
            id: editingId !== null ? editingId : elections.length + 1,
            status: new Date(form.date) > new Date() ? "À venir" : "Terminée",
            ...form
        };

        setElections(editingId !== null ? elections.map(e => e.id === editingId ? newElection : e) : [...elections, newElection]);
        alert(editingId !== null ? "Élection modifiée avec succès !" : "Élection créée avec succès !");
        
        resetForm();
    };

    const resetForm = () => {
        setForm({ name: "", description: "", objectives: "", acceptanceCriteria: "", date: "" });
        setEditingId(null);
        setShowFormModal(false);
    };

    const handleEditElection = (id) => {
        const election = elections.find(e => e.id === id);
        setForm({ ...election });
        setEditingId(id);
        setShowFormModal(true);
    };

    const openDetailsModal = (election) => {
        setSelectedElection(election);
        setShowDetailsModal(true);
    };

    const closeDetailsModal = () => {
        setShowDetailsModal(false);
        setSelectedElection(null);
    };

    return (
        <div className="elections-page">
            <header className="elections-header">
                <h1>🗳 Elections</h1>
                <p>Gérez et visualisez toutes les élections en cours et passées.</p>
                <button className="create-btn" onClick={() => { setShowFormModal(true); setEditingId(null); }}>
                    <FontAwesomeIcon icon={faPlus} /> Créer une élection
                </button>
            </header>

            <section className="elections-list">
                {elections.map((election) => (
                    <div className="election-card" key={election.id}>
                        <h2>{election.name}</h2>
                        <div className="election-info">
                            <p><FontAwesomeIcon icon={faCalendar} /> {new Date(election.date).toLocaleDateString()}</p>
                            <span className={`badge ${election.status === "À venir" ? "upcoming" : "finished"}`}>
                                {election.status === "À venir" ? <FontAwesomeIcon icon={faClock} /> : <FontAwesomeIcon icon={faFlagCheckered} />}
                                {election.status}
                            </span>
                        </div>
                        <div className="election-actions">
                            <button className="details-btn" onClick={() => openDetailsModal(election)}>Voir les détails</button>
                            <button className="edit-btn" onClick={() => handleEditElection(election.id)}>Modifier</button>
                        </div>
                    </div>
                ))}
            </section>

            {/* Modal pour créer/modifier une élection */}
            <Modal 
                isOpen={showFormModal} 
                onRequestClose={resetForm} // Fermez le modal lors du clic à l'extérieur
                className="modal" 
                overlayClassName="overlay"
            >
                <form className="election-form" onSubmit={handleCreateOrUpdateElection}>
                    <h1>{editingId !== null ? "Modifier une Élection" : "Créer une Élection"}</h1>
                    <label htmlFor="electionName">Nom de l'élection :</label>
                    <input 
                        type="text" 
                        id="electionName" 
                        name="name" // Assurez-vous que le nom corresponde à votre état
                        placeholder="Election Muni" 
                        value={form.name} 
                        onChange={handleChange} 
                        required 
                    />

                    <label htmlFor="description">Description :</label>
                    <textarea 
                        id="description" 
                        name="description" 
                        placeholder="Description municipale" 
                        value={form.description} 
                        onChange={handleChange} 
                        required 
                    />

                    <label htmlFor="objectives">Objectifs :</label>
                    <textarea 
                        id="objectives" 
                        name="objectives" 
                        placeholder="Objectifs A" 
                        value={form.objectives} 
                        onChange={handleChange} 
                        required 
                    />

                    <label htmlFor="acceptanceCriteria">Critères d'acceptation :</label>
                    <textarea 
                        id="acceptanceCriteria" 
                        name="acceptanceCriteria" 
                        placeholder="Critères A" 
                        value={form.acceptanceCriteria} 
                        onChange={handleChange} 
                        required 
                    />

                    <label htmlFor="date">Date :</label>
                    <input 
                        type="date" 
                        id="date" 
                        name="date" 
                        value={form.date} 
                        onChange={handleChange} 
                        required 
                    />

                    <div className="form-actions">
                        <button type="submit" className="submit-button">{editingId !== null ? "Modifier" : "Créer"}</button>
                        <button type="button" className="cancel-button" onClick={resetForm}>Annuler</button>
                    </div>
                </form>
            </Modal>

            {/* Modal pour afficher les détails de l'élection */}
   <Modal isOpen={showDetailsModal} onRequestClose={closeDetailsModal} className="modal" overlayClassName="overlay">
    {selectedElection && (
        <>
            <h2>Détails de l'élection</h2>
            <form className="modal-form">
                <div className="form-group">
                    <label>Nom de l'élection :</label>
                    <input type="text" value={selectedElection.name} readOnly />
                </div>
                <div className="form-group">
                    <label>Description :</label>
                    <textarea value={selectedElection.description} readOnly />
                </div>
                <div className="form-group">
                    <label>Objectifs :</label>
                    <input type="text" value={selectedElection.objectives} readOnly />
                </div>
                <div className="form-group">
                    <label>Critères d'acceptation :</label>
                    <input type="text" value={selectedElection.acceptanceCriteria} readOnly />
                </div>
                <div className="form-group">
                    <label>Date :</label>
                    <input type="date" value={new Date(selectedElection.date).toISOString().split('T')[0]} readOnly />
                </div>
                <div className="button-group">
                    <button onClick={closeDetailsModal} className="close-button">Fermer</button>
                </div>
            </form>
        </>
    )}
</Modal>


        </div>
    );
};

export default Elections;