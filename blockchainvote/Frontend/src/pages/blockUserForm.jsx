import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSide from '../components/LeftSide';

import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import '../styles/Signup.css';
import '../styles/BlockUserForm.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { width } from '@fortawesome/free-solid-svg-icons/fa0';

const BlockUserForm = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [errorMessage, setErrorMessage] = useState('');

  return (
    <div className="signup-background">
      <LeftSide />

      <div className="signup-container">
        <div className="signup-container"></div>
        <Header isLogin={true} />
        <h2 style={{ fontWeight: 'bold' }} >{t('welcome_back')}</h2>
        <p style={{ marginBottom: '4%' }} >{t('sign_in_to_continue')}</p>

        <div className="form">
          <div className="security-lock-message">
            <div style={{ marginTop: '-15%' }} className="alert-icon"><i className="fas fa-lock"></i></div>
            <div className="alert-contenu">
              <strong style={{ marginTop: '-4%', margin: '-5px', marginLeft: '-0%' }} >{t('account_security_lock')}</strong>
              <p>{t('account_locked_message')}</p>
              <p2 >{t('account_protection_message')}</p2>
            </div>
          </div>

          <div className="button-container">
            <div className="reset-password-card">
              <div className="icon"><i className="fas fa-key"></i></div>
              <div className="contenu">
                <h3 style={{ marginLeft: '-2%', marginTop: '-2%' }} >{t('reset_password')}</h3>
                <p style={{ marginLeft: '-4%' }} >{t('reset_password_message')}</p>
              </div>
            </div>

            <div style={{ marginTop: '25%', marginLeft: '-81%', height: '33%' }} className="support-item1">
              <div className="icon"><i className="fas fa-headphones"></i></div>
              <div className="contenu">
                <h3 style={{ marginLeft: '-2%', margin: '-10px' }} >{t('contact_support')}</h3>
                <p style={{ marginLeft: '-3%', textAlign: 'left', marginTop: '-10%' }} >
                  {t('contact_support_message')}
                </p>
              </div>
            </div>

            <div style={{ marginTop: '50%', marginLeft: '-80%' }} className="support-item2">
              <div className="icon"><i className="fas fa-shield-alt"></i></div>
              <div className="contenu">
                <h3 style={{ marginLeft: '-2%' }} >{t('security_help')}</h3>
                <p style={{ marginLeft: '-3%' }} >{t('security_help_message')}</p>
              </div>
            </div>
          </div>
          <p className="footer">
            {t('immediate_assistance')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlockUserForm;