// src/pages/CandidatesAdmin.jsx

import React, { useState, useEffect } from 'react';
import '../styles/Candidats.css';

const Candidats = () => {

    const [candidates, setCandidates] = useState([]);

    const [form, setForm] = useState({
        name: "",
        description: "",
        nationality: "",
        city: "",
        birthDate: "",
        birthPlace: "",
        email: "",
        voterCard: "",
        cni: ""
    });

    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        setCandidates([
            {
                id: 1,
                name: "Candidate A",
                description: "Description for A",
                nationality: "Sénégalaise",
                city: "Dakar",
                birthDate: "1990-01-01",
                birthPlace: "Dakar",
                email: "candidateA@mail.com",
                voterCard: "",
                cni: ""
            },
            {
                id: 2,
                name: "Candidate B",
                description: "Description for B",
                nationality: "Sénégalaise",
                city: "Thiès",
                birthDate: "1992-05-10",
                birthPlace: "Thiès",
                email: "candidateB@mail.com",
                voterCard: "",
                cni: ""
            },
        ]);
    }, []);

    // Gestion des inputs
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setForm({
            ...form,
            [name]: files ? URL.createObjectURL(files[0]) : value
        });
    };

    // Ajouter ou modifier un candidat
    const handleAddCandidate = () => {
        if (
            !form.name ||
            !form.description ||
            !form.nationality ||
            !form.city ||
            !form.birthDate ||
            !form.birthPlace ||
            !form.email
        ) {
            alert("Veuillez remplir tous les champs obligatoires !");
            return;
        }

        // MODE MODIFICATION
        if (editingId !== null) {
            setCandidates(candidates.map(c =>
                c.id === editingId ? { ...c, ...form } : c
            ));
            alert("Candidat modifié avec succès !");
            setEditingId(null);
        }
        // MODE AJOUT
        else {
            const newCandidate = {
                id: candidates.length + 1,
                ...form
            };
            setCandidates([...candidates, newCandidate]);
            alert("Candidat ajouté avec succès !");
        }

        // RESET FORMULAIRE
        setForm({
            name: "",
            description: "",
            nationality: "",
            city: "",
             currentResidence: "",
            birthDate: "",
            birthPlace: "",
            email: "",
            voterCard: "",
            cni: ""
        });
    };

    // Remplir le formulaire pour modifier
    const handleEditCandidate = (id) => {
        const candidate = candidates.find(c => c.id === id);
        setForm({ ...candidate });
        setEditingId(id);
    };

    // Supprimer un candidat
    const handleDeleteCandidate = (id) => {
        setCandidates(candidates.filter(c => c.id !== id));
    };

    return (
         <div className="candidates-wrapper">
        <div className="candidates-admin">
            <h1>Gestion des Candidats</h1>

            <div className="add-candidate card">
    <h2>{editingId ? "Modifier le Candidat" : "Ajouter un Candidat"}</h2>

    <label>Nom du Candidat :</label>
    <input name="name" type="text" placeholder='Nom' value={form.name} onChange={handleChange} />

    <label>Description :</label>
    <textarea name="description"placeholder='Description' value={form.description} onChange={handleChange} />

    {/* NATIONALITÉ COMBOBOX */}
    <label>Nationalité :</label>
    <input
        list="nationalities"
        name="nationality"
        value={form.nationality}
        onChange={handleChange}
        placeholder="Choisir ou écrire une nationalité"
    />
    <datalist id="nationalities">
        <option value="Sénégalaise" />
        <option value="Maliènne" />
        <option value="Guinéenne" />
        <option value="Gambienne" />
        <option value="Camerounaise" />
        <option value="Congolaise" />
        <option value="Ivoirienne" />
        <option value="Mauritanienne" />
    </datalist>

    {/* VILLE DE RÉSIDENCE (ORIGINE) */}
    <label>Ville de résidence :</label>
    <input
        list="cities"
        name="city"
        value={form.city}
        onChange={handleChange}
        placeholder="Choisir ou écrire une ville"
    />
    <datalist id="cities">
        <option value="Dakar" />
        <option value="Thiès" />
        <option value="Saint-Louis" />
        <option value="Kaolack" />
        <option value="Ziguinchor" />
        <option value="Louga" />
        <option value="Tambacounda" />
        <option value="Matam" />
        <option value="Kolda" />
    </datalist>

    {/* LIEU DE RÉSIDENCE ACTUEL */}
    <label>Lieu de résidence actuel :</label>
    <input
        type="text"
        name="currentResidence"
        placeholder="Ex: Parcelles Assainies, Médina..."
        value={form.currentResidence}
        onChange={handleChange}
    />

    <label>Date de naissance :</label>
    <input name="birthDate" type="date" placeholder='date de naissance' value={form.birthDate} onChange={handleChange} />

    <label>Lieu de naissance :</label>
    <input name="birthPlace" type="text" placeholder='lieu de naissance' value={form.birthPlace} onChange={handleChange} />

    <label>Email :</label>
    <input name="email" type="email" placeholder='email' value={form.email} onChange={handleChange} />

    <label>Photo Carte d'électeur :</label>
    <input name="voterCard" type="file" accept="image/*" onChange={handleChange} />

    <label>Photo CNI :</label>
    <input name="cni" type="file" accept="image/*" onChange={handleChange} />

    <button onClick={handleAddCandidate}>
        {editingId ? "Modifier" : "Ajouter"}
    </button>

    {editingId && (
        <button
            className="cancel-btn"
            onClick={() => {
                setForm({
                    name: "",
                    description: "",
                    nationality: "",
                    city: "",
                    currentResidence: "",
                    birthDate: "",
                    birthPlace: "",
                    email: "",
                    voterCard: "",
                    cni: ""
                });
                setEditingId(null);
            }}
        >
            Annuler
        </button>
    )}
</div>


            <h2>Liste des Candidats</h2>

            <div className="filter-bar">
                <input
                    type="text"
                    placeholder="Rechercher un candidat (nom, nationalité, ville)..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Description</th>
                            <th>Nationalité</th>
                            <th>Ville</th>
                            <th>Résidence actuelle</th>
                            <th>Date de naissance</th>
                            <th>Lieu de naissance</th>
                            <th>Email</th>
                            <th>Carte électeur</th>
                            <th>CNI</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {candidates
                            .filter(c =>
                                c.name.toLowerCase().includes(search.toLowerCase()) ||
                                c.city.toLowerCase().includes(search.toLowerCase()) ||
                                c.nationality.toLowerCase().includes(search.toLowerCase())
                            )
                            .map(c => (
                                <tr key={c.id}>
                                    <td>{c.name}</td>
                                    <td>{c.description}</td>
                                    <td>{c.nationality}</td>
                                    <td>{c.city}</td>
                                    <td>{c.currentResidence}</td>
                                    <td>{c.birthDate}</td>
                                    <td>{c.birthPlace}</td>
                                    <td>{c.email}</td>

                                    <td>
                                        {c.voterCard ? (
                                            <img src={c.voterCard} className="doc-img" />
                                        ) : <span className="no-img">—</span>}
                                    </td>

                                    <td>
                                        {c.cni ? (
                                            <img src={c.cni} className="doc-img" />
                                        ) : <span className="no-img">—</span>}
                                    </td>

                                    <td className="action-buttons">
                                        <button className="edit-btn" onClick={() => handleEditCandidate(c.id)}>Modifier</button>
                                        <button className="delete-btn" onClick={() => handleDeleteCandidate(c.id)}>Supprimer</button>
                                    </td>
                                </tr>
                            ))}

                    </tbody>
                </table>
            </div>
        </div>
</div>
    );
};

export default Candidats;
