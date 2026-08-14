import React, { useState, useEffect, useRef } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import '../styles/Votants.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Votants = () => {
    const [votersData, setVotersData] = useState([]);
    const printRef = useRef();

    useEffect(() => {
        setVotersData([
            { region: 'Littoral', registered: 500000, voted: 400000 },
            { region: 'Centre', registered: 600000, voted: 500000 },
            { region: 'Ouest', registered: 300000, voted: 250000 },
            { region: 'Nord', registered: 200000, voted: 150000 },
            { region: 'Sud-Ouest', registered: 400000, voted: 350000 },
            { region: 'Nord-Ouest', registered: 350000, voted: 300000 },
            { region: 'Est', registered: 150000, voted: 100000 },
            { region: 'Adamawa', registered: 180000, voted: 120000 },
            { region: 'Sud', registered: 140000, voted: 90000 },
            { region: 'Extreme-Nord', registered: 250000, voted: 200000 },
        ]);

        const interval = setInterval(() => {
            setVotersData(prevData =>
                prevData.map(v => ({
                    ...v,
                    voted: Math.min(v.voted + Math.floor(Math.random() * 1000), v.registered),
                }))
            );
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const data = {
        labels: votersData.map(v => v.region),
        datasets: [
            {
                label: 'Inscrits',
                data: votersData.map(v => v.registered),
                backgroundColor: '#4e73df',
            },
            {
                label: 'Ayant voté',
                data: votersData.map(v => v.voted),
                backgroundColor: '#1cc88a',
            },
            {
                label: 'Non voté',
                data: votersData.map(v => v.registered - v.voted),
                backgroundColor: '#e74a3b',
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Statistiques des Votants par Région', font: { size: 22 } },
        },
    };

  const handlePrint = () => {
    const printContent = printRef.current;

    // Trouver le canvas dans printContent (ChartJS utilise canvas)
    const canvas = printContent.querySelector('canvas');

    // Convertir canvas en image PNG (base64)
    const canvasImg = canvas ? canvas.toDataURL('image/png') : null;

    const printWindow = window.open('', '', 'height=800,width=1000');

    printWindow.document.write('<html><head><title>Statistiques des Votants</title>');
    printWindow.document.write('<style>table{width:100%;border-collapse:collapse;}th,td{padding:10px;border:1px solid #333;}thead{background:#4e73df;color:#fff;}body{font-family: Arial, sans-serif; margin: 20px;}</style>');
    printWindow.document.write('</head><body >');

    // Injecter tableau + autres éléments (sans le canvas)
    printWindow.document.write(printContent.innerHTML);

    // Remplacer le canvas par une image dans le contenu imprimé
    if (canvasImg) {
        printWindow.document.write('<div style="text-align:center; margin-top: 40px;">');
        printWindow.document.write('<h2>Statistiques des Votants par Région</h2>');
        printWindow.document.write(`<img src="${canvasImg}" style="max-width: 900px; width: 100%; height: auto;" />`);
        printWindow.document.write('</div>');
    }

    printWindow.document.write('</body></html>');

    printWindow.document.close();

    // Lancer impression après chargement contenu
    printWindow.onload = function () {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };
};


    return (
        <div className="voters-container">
            <div className="voters-wrapper" ref={printRef}>

                {/* RÉCAPITULATIF */}
                <div className="voters-summary">
                    <h2>Récapitulatif global</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Total Inscrits</th>
                                <th>Total Ayant voté</th>
                                <th>Total Non voté</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{votersData.reduce((a, v) => a + v.registered, 0).toLocaleString()}</td>
                                <td>{votersData.reduce((a, v) => a + v.voted, 0).toLocaleString()}</td>
                                <td>{votersData.reduce((a, v) => a + (v.registered - v.voted), 0).toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* GRAPHIQUE */}
                <div className="voters-chart">
                    <Bar data={data} options={options} />
                </div>

                {/* TABLEAU DÉTAILLÉ */}
                <div className="voters-table">
                    <h2>Données détaillées par région</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Région</th>
                                <th>Inscrits</th>
                                <th>Ayant voté</th>
                                <th>Non voté</th>
                                <th>Non inscrits</th>
                            </tr>
                        </thead>
                        <tbody>
                            {votersData.map((v, i) => (
                                <tr key={i}>
                                    <td>{v.region}</td>
                                    <td>{v.registered.toLocaleString()}</td>
                                    <td>{v.voted.toLocaleString()}</td>
                                    <td>{(v.registered - v.voted).toLocaleString()}</td>
                                    <td>{(1000000 - v.registered).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <button className="print-btn" onClick={handlePrint}>🖨️ Imprimer les résultats</button>
        </div>
    );
};

export default Votants;
