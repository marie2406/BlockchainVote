import React from 'react';
import "../../styles/campsCSS/CampaignForm.css"; 

const CampaignForm = () => {
    return (
       <div className="form-container">
        
            <div className="form-row">
    <div className="form-group">
        <label htmlFor="campaignName">Campaign Name <span className="required">*</span></label>
        <input style={{borderRadius:'8px'}} type="text" id="campaignName" placeholder="Summer Product Launch" required />
    </div>

    <div className="form-group">
        <label htmlFor="country">Country <span className="required">*</span></label>
        <select style={{borderRadius:'8px'}} id="country" required>
            <option value="cameroon">Cameroon</option>
            <option value="france">France</option>
            <option value="usa">USA</option>
        </select>
    </div>
</div>
<div className="formE">
    <div className="formGE">
       <div className='Desc'> <label htmlFor="description">Description <span className="required">*</span></label></div>
        <textarea style={{borderRadius:'8px'}} id="description" placeholder="Launch campaign for new summer collection with influencer partnerships" required rows="4"></textarea>
    </div>
</div>

<div className="formE" style={{ margin: '-50px auto'}}>
    <div className="formG">
        <label className="label-date" htmlFor="startDate">Start Date <span className="required">*</span></label>
        <input style={{borderRadius:'8px'}} type="datetime-local" id="startDate" required />
    </div>
    <div className="formG">
        <label className="label-date" htmlFor="endDate">End Date <span className="required">*</span></label>
        <input style={{borderRadius:'8px'}} type="datetime-local" id="endDate" required />
    </div>
</div>

<div className="formE">
    <div className="formG">
        <label className="label-total" htmlFor="totalBudget">Total Budget <span className="required">*</span></label>
        <input style={{borderRadius:'8px'}} type="text1" id="totalBudget" required placeholder="XAF 5000" />
    </div>
    <div className="formG">
        <label className="label-total" htmlFor="probability">With Probability (%) <span className="required">*</span></label>
        <input style={{borderRadius:'8px'}} type="number" id="probability" required placeholder="15" />
    </div>
</div>

<div className="formE">
    <div className="formG">
        <label className="label-age" htmlFor="ageRange">Age Range <span className="required">*</span></label>
        <div className="age-range">
            <input style={{borderRadius:'8px'}} type="number" id="ageMin" required placeholder="18" />
            <span>to</span>
            <input style={{borderRadius:'8px'}} type="number" id="ageMax" required placeholder="45" />
        </div>
    </div>
    <div className="formG">
        <label className="label-gender" htmlFor="gender">Gender <span className="required">*</span></label>
        <select style={{borderRadius:'8px'}} id="gender" required>
            <option value="">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
        </select>
    </div>
    <div className="formG">
        <label className="label-max" htmlFor="maxWins">Max Wins per User <span className="required">*</span></label>
        <input style={{borderRadius:'8px'}} type="number" id="maxWins" required placeholder="1" />
    </div>
</div>
        </div>
        // </div>
    );
};

export default CampaignForm;