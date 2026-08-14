import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSide from '../components/LeftSide';
import Header from '../components/Header';
import { useTranslation } from 'react-i18next';
import axios from 'axios'; // Importer Axios
import '../styles/Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [criteria, setCriteria] = useState({ lowercase: false, uppercase: false, number: false, length: false });
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'password') {
      setCriteria({
        lowercase: /[a-z]/.test(value),
        uppercase: /[A-Z]/.test(value),
        number: /\d/.test(value),
        length: value.length >= 14,
      });

      if (value.length < 14) {
        setErrorMessage(t('password_error'));
      } else {
        setErrorMessage('');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!criteria.length) {
      alert(t('password_error'));
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setConfirmPasswordError(t('password_mismatch_error'));
      return;
    }

    try {
      // Envoi des données d'inscription au backend
      const response = await axios.post('http://localhost:3000/api/auth/register', {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      });

      console.log(response.data);

      // Rediriger vers la page de message ou de connexion
      navigate('/message'); // ou navigate('/login');
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      setErrorMessage(t('registration_error')); // Assurez-vous d'avoir un message d'erreur approprié
    }
  };

  return (
    <div className="signup-background">
      <LeftSide />
      <div className="signup-container">
        <Header isLogin={false} />
        <h2 style={{ fontWeight: 'bold' }}>{t('welcome')}</h2>
        <p>{t('campaign_description')}</p>
        <form className="signup-form" onSubmit={handleSubmit}>
          <label style={{ textAlign: 'left' }}>
            {t('full_name')} <br />
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Jane Doe" />
            <small>{t('full_name_hint')}</small>
          </label>
          <label style={{ textAlign: 'left' }}>
            {t('company_email')} <br />
            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="jdoe.example@gmail.com" />
            <small>{t('company_email_hint')}</small>
          </label>
          <label style={{ textAlign: 'left' }}>
            {t('create_password')} <br />
            <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required minLength={14} placeholder="••••••••••••••" />
          </label>
          <label style={{ textAlign: 'left' }}>
            {t('confirm_password')} <br />
            <input type={showPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required placeholder="••••••••••••••" style={{ borderColor: confirmPasswordError ? 'red' : '' }} />
            {confirmPasswordError && <p style={{ color: 'red' }}>{confirmPasswordError}</p>}
          </label>

          {/* Affichage des critères de mot de passe */}
          <div className="criteria-container">
            <ul className="criteria">
              <li style={{ color: criteria.lowercase ? 'green' : (formData.password ? 'red' : '') }}>
                {t('password_criteria.lowercase')}
              </li>
              <li style={{ color: criteria.uppercase ? 'green' : (formData.password ? 'red' : '') }}>
                {t('password_criteria.uppercase')}
              </li>
            </ul>
            <ul className="criteria">
              <li style={{ color: criteria.number ? 'green' : (formData.password ? 'red' : '') }}>
                {t('password_criteria.numbers')}
              </li>
              <li style={{ color: criteria.length ? 'green' : (formData.password ? 'red' : '') }}>
                {t('password_criteria.length')}
              </li>
            </ul>
          </div>

          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

          <button type="submit">{t('sign_up')}</button>
        </form>
        <p>
          {t('agree_terms')} <a href="/privacy-policy" className="blue-link">{t('privacy_policy')}</a> {t('and')} <a href="/terms" className="blue-link">{t('terms_conditions')}</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;