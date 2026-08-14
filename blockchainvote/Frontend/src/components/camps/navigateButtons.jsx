import React from 'react';
import PropTypes from 'prop-types';
import "../../styles/campsCSS/NavigateButtons.css"; 

const NavigationButtons = ({ onPrevious, onNext }) => {
    return (
        <div className="navigation-buttons">
            <button className="prev-button" onClick={onPrevious}>
                Previous
            </button>
            <button className="next-button" onClick={onNext}>
                Next
            </button>
        </div>
    );
};

NavigationButtons.propTypes = {
    onPrevious: PropTypes.func.isRequired,
    onNext: PropTypes.func.isRequired,
};

export default NavigationButtons;
