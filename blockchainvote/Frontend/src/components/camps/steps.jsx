// import React from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faBullseye, faGift, faGamepad, faDoorOpen, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
// import PropTypes from 'prop-types';
// import "../../styles/campsCSS/Steps.css"; 

// const stepsData = [
//     { icon: faBullseye, title: "Step 1", description: "Basic Info" },
//     { icon: faGift, title: "Step 2", description: "Rewards" },
//     { icon: faGamepad, title: "Step 3", description: "Playing Points" },
//     { icon: faDoorOpen, title: "Step 4", description: "Entry Channels" },
//     { icon: faCheckCircle, title: "Step 5", description: "Review & Confirm" },
// ];

// const Steps = ({ activeStep }) => {
//     return (
//         <div className="steps">
//             {stepsData.map((step, index) => (
//                 <div key={index} className={`step ${activeStep === index ? 'act' : ''}`}>
//                     <div className="step-circle">
//                         <FontAwesomeIcon icon={step.icon} />
//                     </div>
//                     <div className="step-info">
//                         <div className="step-title">{step.title}</div>
//                         <div className="step-description">{step.description}</div>
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// };

// Steps.propTypes = {
//     activeStep: PropTypes.number.isRequired,
// };

// export default Steps;





// import React from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faBullseye, faGift, faGamepad, faDoorOpen, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
// import PropTypes from 'prop-types';
// import "../../styles/campsCSS/Steps.css"; 

// const stepsData = [
//     { icon: faBullseye, title: "Step 1", description: "Basic Info" },
//     { icon: faGift, title: "Step 2", description: "Rewards" },
//     { icon: faGamepad, title: "Step 3", description: "Playing Points" },
//     { icon: faDoorOpen, title: "Step 4", description: "Entry Channels" },
//     { icon: faCheckCircle, title: "Step 5", description: "Review & Confirm" },
// ];

// const Steps = ({ activeStep }) => {
//     return (
//         <div className="steps">
//             {stepsData.map((step, index) => {
//                 const stepClass = index < activeStep ? 'completed' : (index === activeStep ? 'act' : '');
//                 return (
//                     <div key={index} className={`step ${stepClass}`}>
//                         <div className="step-circle">
//                             <FontAwesomeIcon icon={step.icon} />
//                         </div>
//                         <div className="step-info">
//                             <div className="step-title">{step.title}</div>
//                             <div className="step-description">{step.description}</div>
//                         </div>
//                     </div>
//                 );
//             })}
//         </div>
//     );
// };

// Steps.propTypes = {
//     activeStep: PropTypes.number.isRequired,
// };

// export default Steps;





import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBullseye, faGift, faGamepad, faDoorOpen, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import PropTypes from 'prop-types';
import "../../styles/campsCSS/Steps.css"; 

const stepsData = [
    { icon: faBullseye, title: "Step 1", description: "Basic Info" },
    { icon: faGift, title: "Step 2", description: "Rewards" },
    { icon: faGamepad, title: "Step 3", description: "Playing Points" },
    { icon: faDoorOpen, title: "Step 4", description: "Entry Channels" },
    { icon: faCheckCircle, title: "Step 5", description: "Review & Confirm" },
];

const Steps = ({ activeStep }) => {
    return (
        <div className="steps">
            {stepsData.map((step, index) => {
                const stepClass = index < activeStep ? 'completed' : (index === activeStep ? 'act' : '');
                <style>
                    {`
                    .completed{
                    background: transparent;
                    color: #28a745;
                        }
                     `}
                </style>
                return (
                    <div key={index} className={`step ${stepClass}`}>
                        <div className="step-circle">
                            <FontAwesomeIcon icon={step.icon} />
                        </div>
                        <div className="step-info">
                            <div className="step-title">{step.title}</div>
                            <div className="step-description">{step.description}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

Steps.propTypes = {
    activeStep: PropTypes.number.isRequired,
};

export default Steps;



