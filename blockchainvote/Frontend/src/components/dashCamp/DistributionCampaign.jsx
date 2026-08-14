import React from 'react';
import '../../styles/dashCampCSS/DistributionCampaign.css';

const DistributionCampaign = () => {

    return (
        // <div className="containDistribution">
        //     <div className="Distribution winners">
        //         <h2>Total Winners</h2>
        //         <p>1,245</p>
        //     </div>
        //     <div className="Distribution non-winners">
        //         <h2>Total Non-Winners</h2>
        //         <p>1,602</p>
        //     </div>
        //     <div className="Distributionwin-rate">
        //         <h2>Win Rate</h2>
        //         <p>43.7%</p>
        //     </div>
        //     <div className="Distribution reward-value">
        //         <h2>Avg. Reward Value</h2>
        //         <p>XAF 7,003</p>
        //     </div>
        // </div>
        <div className="containDistribution">
            <h1 className="Distributiontitle">Rewards Distribution</h1>
            <div className="budinfo">
                <span className="budget">Budget Spent: <g style={{fontWeight:'bold', color:'black'}}>XAF 8,739</g></span> 
                <span className="remaining">Remaining: <g style={{fontWeight:'bold', color:'black'}}>XAF 6,250</g></span>
            </div>
            <div className="Distributions">
                <div style={{height:'50%', width:'15%'}} className="Distribution winners">
                    <h2 style={{marginLeft: '-85px',color:'#169206ff',marginTop:'-10px',fontWeight:'bold',fontSize:'15px'}} >Total Winners</h2>
                    <p style={{marginLeft: '-120px',color:'#151615ff',marginTop:'-10px', fontSize:'25px',fontWeight:'bold'}} >1,245</p>
                </div>
                <div style={{height:'50%', width:'15%'}} className="Distribution non-winners">
                    <h2 style={{marginLeft: '-50px',color:'#db0902ff',marginTop:'-10px',fontWeight:'bold',fontSize:'15px'}} >Total Non-Winners</h2>
                    <p style={{marginLeft: '-120px',color:'#151615ff',marginTop:'-10px', fontSize:'25px',fontWeight:'bold'}} >1,602</p>
                </div>
                <div style={{height:'50%', width:'15%'}} className="Distribution win-rate">
                    <h2 style={{marginLeft: '-115px',color:'#034c7cff',marginTop:'-10px',fontWeight:'bold',fontSize:'15px'}} >Win Rate</h2>
                    <p style={{marginLeft: '-120px',color:'#151615ff',marginTop:'-10px', fontSize:'25px',fontWeight:'bold'}} >43.7%</p>
                </div>
                <div style={{height:'50%', width:'15%'}} className="Distribution reward-value">
                    <h2 style={{marginLeft: '-55px',color:'#b824d6ff',marginTop:'-10px',fontWeight:'bold',fontSize:'15px'}} >Avg. Reward Value</h2>
                    <p style={{marginLeft: '-70px',color:'#151615ff',marginTop:'-10px', fontSize:'25px',fontWeight:'bold'}} >XAF 7,003</p>
                </div>
            </div>
        </div>
    );
};

export default DistributionCampaign;