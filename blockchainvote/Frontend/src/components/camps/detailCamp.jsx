import React from 'react';
import "../../styles/campsCSS/DetailCamp.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQrcode } from '@fortawesome/free-solid-svg-icons';

const DetailCamp = () => {
  return (
    <div className="container">
      <div className="hed">
      <h2 style={{textAlign:'center',marginBottom:'20px'}} >Review & Confirm</h2>
      </div>
      <div className="end">
      <div className="campaign-details">
        <h3>Campaign Details</h3>
        <div className="str">
        <div className="detail-item">
          <strong>Campaign Name:</strong>
          <span style={{marginLeft:'5%'}} >Summer Product Launch</span>
        </div>
        <div className="detail-item">
          <strong>Country:</strong>
          <span style={{marginLeft:'12%'}} >Cameroon</span>
        </div>
        <div style={{marginRight:'-110px'}} className="detail-item">
          <strong>Age Range:</strong>
          <span style={{marginLeft:'14%'}} >18 - 45</span>
        </div>  
        </div>

        <div className="str">
        <div style={{marginTop:'12px'}} className="detail-item">
          <strong style={{marginLeft:'-4%'}} >Start Date:</strong> 
          <span style={{marginLeft:'5%'}} >8/7/2025, 11:05 AM</span>
        </div>
        <div style={{marginTop:'12px'}} className="detail-item">
          <strong>End Date:</strong> 
          <span style={{marginLeft:'12%'}} >8/20/2025, 11:59 PM</span>
        </div>
        <div style={{marginRight:'-100px', marginTop:'12px'}} className="detail-item">
          <strong>Gender:</strong> 
          <span style={{marginLeft:'14%'}} >All Genders</span>
        </div>
        </div>

        <div className="str">
        <div style={{marginTop:'12px'}} className="detail-item">
          <strong style={{marginLeft:'-6%'}}>Budget:</strong> 
          <span style={{marginLeft:'5%'}}>XAF 5,000</span>
        </div>
        <div style={{marginTop:'11px'}} className="detail-item">
          <strong style={{marginLeft:'6%'}}>Win Probability:</strong>
          <span style={{marginLeft:'14%'}}>15%</span>
        </div>
        <div style={{marginRight:'-100px', marginTop:'13px'}} className="detail-item">
          <strong style={{marginLeft:'10%'}}>Max Wins per User:</strong> 
          <span style={{marginLeft:'14%'}} >1</span>
        </div>
        </div>
        <div className="detail-item">
          <strong style={{marginLeft:'-1%'}}>Description:</strong> 
          <span style={{marginLeft:'2%'}}>Launch campaign for new summer collection with influencer partnerships</span>
        </div>
      </div>
      </div>

      <div style={{marginTop:'2%'}} className="end">
      <div className="campaign-details">
        <h3>Rewards (2)</h3>
        <div style={{backgroundColor:'#ebe8e8ff',padding:'5px', borderRadius:'8px'}} className="str">
        <div className="detail-item">
          <strong style={{marginLeft:'2%', color:'black', marginTop:'5px'}}>XAF 1000 Airtime Credit </strong>
          <span style={{marginLeft:'2%', color:'#9e9d9dff'}} >Airtime*XAF 1,000*Qty:30*60% chance </span>
        </div>
      </div>
      <div style={{backgroundColor:'#ebe8e8ff',padding:'5px', marginTop:'12px', borderRadius:'8px'}}  className="str">
        <div style={{marginTop:'12px'}} className="detail-item">
          <strong style={{marginLeft:'1.5%', color:'black'}} >10 Cans of Heineken:</strong> 
          <span style={{marginLeft:'2%', color:'#9e9d9dff'}} >Physical gift*XAF 18,000*Qty:20*60% chance</span>
        </div>
        </div>
    </div>
  </div>


  <div style={{marginTop:'2%'}} className="end">
      <div className="campaign-details">
        <h3>Playing Point (2)</h3>
        <div style={{backgroundColor:'#ebe8e8ff',padding:'5px', borderRadius:'8px',fontFamily:'Arial'}} className="str">
        <div className="detail-item">
          <strong style={{marginLeft:'0.5%', color:'black', marginTop:'5px'}}>Grand China Mall </strong>
          <span style={{marginLeft:'2%', color:'#9e9d9dff'}} >Rue Koloko Akwa,Douala,Littoral*Daily*active*v112e0kb9qts-jgdoxiwrj </span>
        </div>
      </div>
      <div style={{backgroundColor:'#ebe8e8ff',padding:'5px', marginTop:'12px', borderRadius:'8px'}}  className="str">
        <div style={{marginTop:'12px'}} className="detail-item">
          <strong style={{marginLeft:'1%', color:'black'}} >Douala Grand Mall</strong> 
          <span style={{marginLeft:'2%', color:'#9e9d9dff'}} >Rond Point Aeroport,Douala,Littoral*Daily*active*v112e0kb9qts-jgdoxiwrj </span>
        </div>
        </div>
    </div>
  </div>

  <div style={{marginTop:'2%'}} className="end">
      <div className="campaign-details">


        <h3>Entry Channels</h3>
        <div style={{backgroundColor:'#ebe8e8ff',padding:'25px', borderRadius:'8px',fontFamily:'Arial'}} className="str">
        <div className="detail-item">
            <FontAwesomeIcon icon={faQrcode} className="emo" style={{marginLeft:'-98%',fontSize:'18px', color:'blue', marginBottom:'-6px', borderRadius:'5px', backgroundColor:'#6178b8ff'}}/>
          <strong style={{marginLeft:'-1%', color:'black', marginTop:'-25px'}}>QR Code </strong>
          <span style={{marginLeft:'3%', color:'#9e9d9dff', marginTop:'2px'}} >Users can participate by scanning QR Codes at specific locations </span>
          </div>
        </div>
     
      
        
    </div>
    </div>

  </div>
    
  );
};

export default DetailCamp;
