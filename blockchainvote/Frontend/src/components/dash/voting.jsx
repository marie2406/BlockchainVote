import React, { useState } from 'react';
import '../../styles/dashCSS/voting.css';

const Voting = () => {
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [voteConfirmed, setVoteConfirmed] = useState(false);
    const [formVisible, setFormVisible] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");

    const [userInfo, setUserInfo] = useState({
        name: "",
        email: "",
        idCard: "",
        description: "",
        photo: null
    });

    const candidates = [
        {
            name: "Rodomice",
            image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80",
            description:
                "Rodomice est un candidat animé par une conviction profonde : le changement durable passe par l’innovation et l’écoute citoyenne."
        },
        {
            name: "Culstern",
            image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
            description:
                "Culstern représente l’expérience au service du peuple avec fiabilité et pragmatisme."
        },
        {
            name: "Fraudrien",
            image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
            description:
                "Fraudrien incarne la voix des nouvelles générations avec une vision moderne et écologique."
        },
        {
            name: "Michenzo",
            image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
            description:
                "Michenzo vise un équilibre entre économie, justice sociale et bien-être collectif."
        }
    ];

    // 🎯 Vérification du formulaire
    const validateForm = () => {
    if (!userInfo.name.trim())
        return "Le nom complet est obligatoire.";

    // Vérification email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!userInfo.email.trim())
        return "L'adresse email est obligatoire.";
    if (!emailRegex.test(userInfo.email))
        return "L'adresse email n'est pas valide.";

    // Vérification numéro carte électeur
    const idRegex = /^[0-9]{8,}$/;  // minimum 8 chiffres
    if (!userInfo.idCard.trim())
        return "Le numéro de carte d'électeur est obligatoire.";
    if (!idRegex.test(userInfo.idCard))
        return "Le numéro de carte d'électeur doit contenir au moins 8 chiffres.";

    if (!userInfo.description.trim())
        return "La description est obligatoire.";

    if (!userInfo.photo)
        return "Vous devez importer votre photo.";

    return "";
};


    // Clic sur "Voter ce candidat"
    const chooseCandidate = (candidate) => {
        if (voteConfirmed) return;
        setSelectedCandidate(candidate);
        setFormVisible(true);
    };

    const openConfirmModal = () => {
        const error = validateForm();
        if (error) {
            setErrorMessage(error);
            return;
        }
        setErrorMessage("");
        setShowConfirmModal(true);
    };

    const confirmVote = () => {
        setVoteConfirmed(true);
        setShowConfirmModal(false);
        setFormVisible(false);
    };

    return (
        <div className="voting-container">
            <h1 className="vote-title">Élection — Votez pour votre candidat</h1>

            <div className="candidate-container">
                {candidates.map((candidate, index) => (
                    <div
                        className={`candidate ${selectedCandidate === candidate ? "selected" : ""}`}
                        key={index}
                    >
                        <img src={candidate.image} alt={candidate.name} />

                        <div className="candidate-info">
                            <h2>{candidate.name}</h2>
                            <p>{candidate.description}</p>
                        </div>

                        <button
                            className="select-button"
                            disabled={voteConfirmed}
                            onClick={() => chooseCandidate(candidate)}
                        >
                            {selectedCandidate === candidate
                                ? "Candidat sélectionné"
                                : "Voter ce candidat"}
                        </button>
                    </div>
                ))}
            </div>

            {/* FORMULAIRE */}
            {formVisible && !voteConfirmed && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h3>Entrez vos informations :</h3>

                        {errorMessage && (
                            <p className="error-message">{errorMessage}</p>
                        )}

                        <input
                            type="text"
                            placeholder="Nom complet"
                            value={userInfo.name}
                            onChange={(e) =>
                                setUserInfo({ ...userInfo, name: e.target.value })
                            }
                        />

                        <input
                            type="email"
                            placeholder="Adresse email"
                            value={userInfo.email}
                            onChange={(e) =>
                                setUserInfo({ ...userInfo, email: e.target.value })
                            }
                        />

                        <input
                            type="text"
                            placeholder="Numéro de carte d'électeur"
                            value={userInfo.idCard}
                            onChange={(e) =>
                                setUserInfo({ ...userInfo, idCard: e.target.value })
                            }
                        />

                        <textarea
                            className="small-description"
                            placeholder="Décrivez-vous en quelques mots..."
                            value={userInfo.description}
                            onChange={(e) =>
                                setUserInfo({ ...userInfo, description: e.target.value })
                            }
                        ></textarea>

                        <label className="photo-label">
                            Importer votre photo :
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setUserInfo({
                                        ...userInfo,
                                        photo: e.target.files[0]
                                    })
                                }
                            />
                        </label>

                        <div className="modal-buttons">
                            <button className="confirm-button" onClick={openConfirmModal}>
                                Confirmer mon vote
                            </button>
                            <button
                                className="modal-cancel"
                                onClick={() => setFormVisible(false)}
                            >
                                Annuler
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL DE CONFIRMATION */}
            {showConfirmModal && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h3>Confirmation du vote</h3>
                        <p className="confirm-text">
                            Voulez-vous vraiment voter pour <strong>{selectedCandidate.name}</strong> ?
                        </p>

                        <div className="modal-buttons">
                            <button className="modal-confirm" onClick={confirmVote}>
                                Oui, confirmer
                            </button>
                            <button
                                className="modal-cancel"
                                onClick={() => setShowConfirmModal(false)}
                            >
                                Annuler
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Voting;
