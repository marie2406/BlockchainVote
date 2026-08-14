import React from 'react';
import '../../styles/dashCampCSS/BudgetUtilization.css';

const BudgetUtilization = () => {
    const spent = 8750;
    const totalBudget = 15000; // Exemple de budget total
    const utilizedPercentage = (spent / totalBudget) * 100;
    const remaining = totalBudget - spent;

    return (
        <div className="budget-utilization-container">
            <h2 className="budget-title">Budget Utilization</h2>
            <div className="budget-spent">
                <span>Spent: </span>
                <strong style={{marginTop:'0%'}}>XAF {spent}</strong>
            </div>
            <div className="budget-progress">
                <div className="progress-bar">
                    <div className="progress" style={{ width: `${utilizedPercentage}%` }}></div>
                </div>
                <div className="progress-text">
                    <span>{utilizedPercentage.toFixed(0)}% utilized</span>
                    <span>Remaining: XAF {remaining}</span>
                </div>
            </div>
        </div>
    );
};

export default BudgetUtilization;