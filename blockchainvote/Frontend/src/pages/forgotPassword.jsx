import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSide from '../components/LeftSide';

import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import '../styles/Signup.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(); // Utiliser le hook pour les traductions
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(24); // Timer pour renvoyer le code

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage(t('invalid_email')); // Clé de traduction
      return;
    }

    setSuccessMessage(t('verification_code_sent')); // Clé de traduction
    setIsCodeSent(true);
    setEmail('');
    startResendTimer();
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    if (code.length !== 6) {
      setErrorMessage(t('invalid_verification_code')); // Clé de traduction
      return;
    }

    navigate('/resetPassword');
  };

  const startResendTimer = () => {
    setResendTimer(24);
    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="signup-background">
      <LeftSide />

      <div className="signup-container">
        <Header isLogin={true} />
        <h2 style={{ fontWeight: 'bold', fontSize: '20px' }} >{t('welcome_to_cmp')}👋</h2>
        <p style={{ marginBottom: '2%', marginTop: '10px' }} >{t('campaign_management_simple')}</p>
        <h3 style={{ marginBottom: '-10px' }} >{t('verify_your_email')}</h3>
        <p>{t('verification_code_sent')}</p>

        {!isCodeSent ? (
          <form className="signup-form" onSubmit={handleEmailSubmit}>
            <label style={{ textAlign: 'left' }}>
              {t('email_address')}:
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder={t('email_placeholder')}
                style={{ marginTop: '10px', marginBottom: '5px' }}
              />
            </label>
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
            <button type="submit" className="btn-primary">{t('send_verification_code')}</button>
          </form>
        ) : (
          <form className="signup-form" onSubmit={handleCodeSubmit}>
            <label style={{ textAlign: 'left' }}>
              {t('enter_verification_code')}:
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                placeholder="******"
                style={{ marginTop: '10px', marginBottom: '5px' }}
              />
            </label>
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            <button type="submit" className="btn-primary">{t('verify')}</button>
            <p>
              <a href="#" onClick={() => setIsCodeSent(false)}>{t('resend_code')}</a>
            </p>
          </form>
        )}
        {resendTimer > 0 && <p>{t('resend_timer', { seconds: resendTimer })}</p>}
        <p>
          {t('back_to')} <a href="/login">{t('log_in')}</a>.
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;