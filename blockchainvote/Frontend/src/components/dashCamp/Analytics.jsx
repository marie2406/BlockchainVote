import React from 'react';
import { Line } from 'react-chartjs-2';
import { Bar } from 'react-chartjs-2';
import { Doughnut } from 'react-chartjs-2'; // dependance pour prendre les graphes
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);
import '../../styles/dashCampCSS/Analytics.css';

const Analytics = () => {
    // Données pour le graphique de ligne
    const lineData = {
        labels: ['Jan 15', 'Jan 16', 'Jan 17', 'Jan 18', 'Jan 19', 'Jan 20', 'Jan 21'],
        datasets: [
            {
                label: 'Daily Engagement Trends',
                data: [100, 120, 150, 130, 170, 160, 190],
                borderColor: '#007bff',
                fill: false,
            },
        ],
    };

    // Données pour le graphique à secteurs
    const doughnutData = {
        labels: ['Mobile', 'Tablet', 'Desktop'],
        datasets: [
            {
                data: [50, 30, 20],
                backgroundColor: ['#007bff', '#28a745', '#ffc107'],
                cutout: '0%', // Ajustez cette valeur pour changer l'épaisseur
            },
        ],
    };

    // Données pour le graphique à barres
    const barData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [
            {
                label: 'Participant Growth',
                data: [1000, 1500, 2000, 2500, 3000],
                backgroundColor: '#28a745',
            },
        ],
    };

    return (
        <div className="Analytics-container">
            <div className="cardAnalytics">
                <h2 className='hAnalytics'>Daily Engagement Trends</h2>
                <Line data={lineData} />
            </div>
            <div className="cardAnalytics">
                <h2 className='hAnalytics'>Device Usage</h2>
                <Doughnut data={doughnutData} />
            </div>
            <div className="cardAnalytics">
                <h2 className='hAnalytics'>Participant Growth</h2>
                <Bar data={barData} />
            </div>
            <div className="cardAnalytics">
                <h2 className='hAnalytics'>Key Performance Indicators</h2>
                <ul>
                    <span>Conversion Rate:</span>
                    <span style={{fontWeight:'bold', display:'flex', marginLeft:'90%',marginTop:'-20px'}}>5.8%</span>
                    <span>Click-Through Rate:</span>
                    <span style={{fontWeight:'bold', display:'flex', marginLeft:'90%',marginTop:'-20px'}}>3.2%</span>
                    <span>Total Impressions:</span>
                    <span style={{fontWeight:'bold', display:'flex', marginLeft:'90%',marginTop:'-20px'}}>145,000</span>
                    <span>Total Clicks:</span>
                    <span style={{fontWeight:'bold', display:'flex', marginLeft:'90%',marginTop:'-20px'}}>8,410</span>
                    <span>Total Conversions:</span>
                    <span style={{fontWeight:'bold', display:'flex', marginLeft:'90%',marginTop:'-20px'}}>269</span>

                </ul>
            </div>
        </div>
    );
};

export default Analytics;