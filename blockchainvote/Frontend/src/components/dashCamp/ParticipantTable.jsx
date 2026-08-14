// import React from 'react';
// import '../../styles/dashCampCSS/ParticipantTable.css';


// const ParticipantTable = () => {
//     const participants = [
//         { id: 'SJ', firstName: 'Sarah', lastName: 'Johnson', phone: '+237 652315450', neighborhood: 'Douala Bepanda', ageRange: '25-34', gender: 'Female', joinDate: '1/16/2024', status: 'Active' },
//         { id: 'MC', firstName: 'Michael', lastName: 'Chen', phone: '+237 652315450', neighborhood: 'Yaoundé Tsinga', ageRange: '25-34', gender: 'Male', joinDate: '1/16/2024', status: 'Active' },
//         { id: 'ER', firstName: 'Emily', lastName: 'Rodriguez', phone: '+237 680123456', neighborhood: 'Bafoussam', ageRange: '25-34', gender: 'Female', joinDate: '1/16/2024', status: 'Active' },
//         { id: 'DW', firstName: 'David', lastName: 'Wilson', phone: '+237 680123456', neighborhood: 'Maroua', ageRange: '25-34', gender: 'Male', joinDate: '1/16/2024', status: 'Inactive' },
//         { id: 'JB', firstName: 'Jessica', lastName: 'Brown', phone: '+237 673871549', neighborhood: 'Garoua', ageRange: '25-34', gender: 'Female', joinDate: '1/16/2024', status: 'Active' },
//         { id: 'RD', firstName: 'Robert', lastName: 'Davis', phone: '+237 678745612', neighborhood: 'Kibuli', ageRange: '25-34', gender: 'Male', joinDate: '1/16/2024', status: 'Active' },
//     ];

//     return (
//         <div style={{backgroundColor:'white'}} className="participant-table-container">
//             <table className="participant-table">
//                 <thead>
//                     <tr>
//                         <th>First Name</th>
//                         <th>Last Name</th>
//                         <th>Phone Number</th>
//                         <th>Neighborhood</th>
//                         <th>Age Range</th>
//                         <th>Gender</th>
//                         <th>Join Date</th>
//                         <th>Status</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {participants.map((participant) => (
//                         <tr key={participant.id}>
//                             <td>{participant.firstName}</td>
//                             <td>{participant.lastName}</td>
//                             <td>{participant.phone}</td>
//                             <td>{participant.neighborhood}</td>
//                             <td>{participant.ageRange}</td>
//                             <td>{participant.gender}</td>
//                             <td>{participant.joinDate}</td>
//                             <td>{participant.status}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default ParticipantTable;










import React from 'react';
import '../../styles/dashCampCSS/ParticipantTable.css';

const ParticipantTable = () => {
    const participants = [
        { id: 'SJ', firstName: 'SJ Sarah', lastName: 'Johnson', phone: '+237 652315450', neighborhood: 'Douala Bepanda', ageRange: '25-34', gender: 'Female', joinDate: '1/16/2024', status: 'Active' },
        { id: 'MC', firstName: 'MC Michael', lastName: 'Chen', phone: '+237 652315450', neighborhood: 'Yaoundé Tsinga', ageRange: '25-34', gender: 'Male', joinDate: '1/16/2024', status: 'Active' },
        { id: 'ER', firstName: 'ER Emily', lastName: 'Rodriguez', phone: '+237 680123456', neighborhood: 'Bafoussam', ageRange: '25-34', gender: 'Female', joinDate: '1/16/2024', status: 'Active' },
        { id: 'DW', firstName: 'DW David', lastName: 'Wilson', phone: '+237 680123456', neighborhood: 'Maroua', ageRange: '25-34', gender: 'Male', joinDate: '1/16/2024', status: 'Inactive' },
        { id: 'JB', firstName: 'JB Jessica', lastName: 'Brown', phone: '+237 673871549', neighborhood: 'Garoua', ageRange: '25-34', gender: 'Female', joinDate: '1/16/2024', status: 'Active' },
        { id: 'RD', firstName: 'RD Robert', lastName: 'Davis', phone: '+237 678745612', neighborhood: 'Kibuli', ageRange: '25-34', gender: 'Male', joinDate: '1/16/2024', status: 'Active' },
    ];

    return (
        <div style={{backgroundColor:'white'}} className="participant-table-container">
            <table className="participant-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Phone Number</th>
                        <th>Neighborhood</th>
                        <th>Age Range</th>
                        <th>Gender</th>
                        <th>Join Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {participants.map((participant) => (
                        <tr key={participant.id}>

                            <td>
                                <span
                                    style={{
                                        display: 'inline-block',
                                        width: '30px',  // Largeur du cercle
                                        height: '30px', // Hauteur du cercle
                                        borderRadius: '50%', // Forme circulaire
                                        backgroundColor: 'rgba(173, 216, 230, 0.6)', // Couleur de fond
                                        color: '#2196f3', // Couleur du texte
                                        textAlign: 'center', // Centrer le texte
                                        lineHeight: '30px', // Alignement vertical
                                        fontWeight: 'bold', // Texte en gras
                                        marginRight: '10px' // Espace à droite
                                    }}
                                >
                                    {participant.id}
                                </span>
                            </td>

                            <td>{participant.firstName}</td>
                            <td>{participant.lastName}</td>
                            <td>{participant.phone}</td>
                            <td>{participant.neighborhood}</td>
                            <td>{participant.ageRange}</td>
                            <td>{participant.gender}</td>
                            <td>{participant.joinDate}</td>
                            <td style={{backgroundColor:'transparent'}} className={`participantstatus ${participant.status.toLowerCase()}`}>
                                {/* <span style={{ marginLeft: '10px',height:'-5%',width:'-5%' }}>
                                    {participant.status === "Active" }
                                    {participant.status === "Scheduled"}
                                    {participant.status === "Ended"}
                                </span>
                                <span>{participant.status}</span> */}
                                <span
                                    style={{
                                        display: 'inline-block',
                                        padding: '5px 10px',
                                        borderRadius: '20px',
                                        fontWeight: 'bold',
                                        marginLeft: '10px',
                                        fontSize: '0.9em',    // Réduire la taille de la police
                                        backgroundColor: participant.status === "Active" ? 'rgba(76, 175, 80, 0.3)' :
                                            participant.status === "Scheduled" ? 'rgba(33, 150, 243, 0.3)' : // Couleur bleue pour "Scheduled"
                                            participant.status === "Inactive" ? 'rgba(170, 168, 166, 0.3)' :
                                            'transparent', // Couleur de fond par défaut
                                        color: participant.status === "Active" ? '#4caf50' :
                                            participant.status === "Scheduled" ? '#2196f3' : // Couleur de texte pour "Scheduled"
                                            participant.status === "Inactive" ? '#2b2a2aff' :
                                            '#000' // Couleur de texte par défaut
                                    }}
                                >
                                    {participant.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ParticipantTable;