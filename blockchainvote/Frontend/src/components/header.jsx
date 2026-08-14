import React from 'react';
import LanguageSelector from '../components/LanguageSelector'; 
import { useTranslation } from 'react-i18next';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Header = ({ isLogin }) => {
  const { t } = useTranslation();

  return (
    <div className="signup-header">
      <LanguageSelector />
      <div className="login-link">
        <span>
          {isLogin ? t('dont_have_account') : t('already_have_account')} 
          <a 
            href={isLogin ? "/signup" : "/login"} 
            className="blue-link"
          >
            {isLogin ? t('sign_up_') : t('log_in')}
          </a>
        </span>
      </div>
    </div>
  );
};

export default Header;