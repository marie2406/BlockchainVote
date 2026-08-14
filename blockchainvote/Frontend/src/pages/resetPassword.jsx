import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSide from '../components/LeftSide';

import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import '../styles/Signup.css';

const ResetPassword = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(); // Utiliser le hook pour les traductions
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleResetSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (newPassword.length < 6) {
      setErrorMessage(t('password_too_short')); // Clé de traduction
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage(t('passwords_do_not_match')); // Clé de traduction
      return;
    }

    // Appeler l'API pour réinitialiser le mot de passe ici
    setSuccessMessage(t('password_reset_success')); // Clé de traduction
    setNewPassword('');
    setConfirmPassword('');

    // Redirection après succès
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="signup-background">
      <LeftSide />

      <div className="signup-container">
        <Header isLogin={true} />
        <h2>{t('reset_your_password')}🔑</h2>
        <p>{t('please_enter_new_password')}</p>

        <form className="signup-form" onSubmit={handleResetSubmit}>
          <label style={{ textAlign: 'left' }}>
            {t('new_password')}:
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder={t('new_password_placeholder')}
              style={{ marginTop: '10px', marginBottom: '5px' }}
            />
          </label>
          <label style={{ textAlign: 'left' }}>
            {t('confirm_password')}:
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder={t('confirm_password_placeholder')}
              style={{ marginTop: '10px', marginBottom: '5px' }}
            />
          </label>
          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
          {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
          <button type="submit" className="btn-primary">{t('reset_password')}</button>
        </form>
        <p>
          {t('back_to')} <a href="/login">{t('log_in')}</a>.
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;