import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSide from '../components/LeftSide';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import apiService from '../Api/apiService'; // <-- importer Axios
import '../styles/Signup.css';

const Login = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setErrorMessage(t('password_error'));
      return;
    }

    try {
      // Appel au backend
      const response = await apiService.post('/api/auth/login', formData);

      // Stockage du token et du rôle
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role);

      // Redirection vers le dashboard
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setErrorMessage('Email ou mot de passe incorrect');
    }
  };

  return (
    <div className="signup-background">
      <LeftSide />
      <div className="signup-container">
        <Header isLogin={true} />
        <h2 style={{ fontWeight: 'bold' }}>{t('welcome_back')}</h2>
        <p>{t('sign_in_to_continue')}</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <label style={{ textAlign: 'left' }}>
            {t('email_address')}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder={t('email_address')}
              style={{ marginTop: '10px', marginBottom: '5px' }}
            />
          </label>

          <label
            style={{
              textAlign: 'left',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>{t('password')}</span>
            <a href="/forgotPassword" className="forgot-password-link">
              {t('forgot_password')}
            </a>
          </label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder={t('password')}
            style={{ marginBottom: '20px' }}
          />

          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

          <button type="submit">{t('sign_in')}</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
