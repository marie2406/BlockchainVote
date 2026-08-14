import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Message from './pages/Message';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import BlockUserForm from './pages/BlockUserForm';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import Sidebar from './components/Sidebar';
import EditCampaigns from './pages/EditCampaigns';
import Step2Component from './pages/Step2Component';
import Step3Component from './pages/Step3Component';
import Step4Component from './pages/Step4Component';
import Step5Component from './pages/Step5Component';
import AddRewards from './pages/addRewards';
import PointAdd from './pages/pointAdd';
import DashCampaign from './pages/DashCampaign';
import OverviewCampaign from './pages/OverviewCampaign';
import ParticipantCampaign from './pages/ParticipantCampaign';
import CampaignReward from './pages/CampaignReward';
import InventoryCampaign from './pages/InventoryCampaign';
import PlayPointCampaign from './pages/PlayPointCampaign';
import EntryCampaign from './pages/EntryCampaign';
import AnalyticsCampaign from './pages/AnalyticsCampaign';
// import Step4Component from './pages/Step4Component'; 
// import Step5Component from './pages/Step5Component'; 
// import Participants from './pages/Participants';
import Candidats from './pages/Candidats';
import Elections from './pages/Elections';
import Votants from './pages/Votants';
import Settings from './pages/settings';
import Help from './pages/help';
// import LanguageSelector from "./components/LanguageSelector"; // pour traduire la langue

import './App.css';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

const AppContent = () => {
  const location = useLocation();

  // Liste des chemins où la sidebar ne doit pas s'afficher
  const hiddenRoutes = [
    '/login',
    '/signup',
    '/forgotPassword',
    '/resetPassword',
    '/blockUserForm',
    '/message',
    '/'
  ];

  // Vérifie si l'URL actuelle est dans la liste des routes cachées
  const showSidebar = !hiddenRoutes.includes(location.pathname);

  return (
    <div>
      {showSidebar && <Sidebar />} {/* Affiche la sidebar si ce n'est pas une route cachée */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/message" element={<Message />} />
        <Route path="/forgotPassword" element={<ForgotPassword />} />
        <Route path="/resetPassword" element={<ResetPassword />} />
        <Route path="/blockUserForm" element={<BlockUserForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dash-campaign/:campaignName" element={<DashCampaign />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/edit-campaign/:campaignName" element={<EditCampaigns />} /> {/* Ajoutez cette ligne */}
        <Route path="/campaign-step-2" element={<Step2Component />} />
        <Route path="/campaign-step-3" element={<Step3Component />} />
        <Route path="/campaign-step-4" element={<Step4Component />} />
        <Route path="/campaign-step-5" element={<Step5Component />} />
        <Route path="/addRewards" element={<AddRewards />} />
        <Route path="/pointAdd" element={<PointAdd />} />
        <Route path="/OverviewCampaign" element={<OverviewCampaign />} />
        <Route path="/ParticipantCampaign" element={<ParticipantCampaign />} />
        <Route path="/CampaignReward" element={<CampaignReward />} />
        <Route path="/InventoryCampaign" element={<InventoryCampaign />} />
        <Route path="/PlayPointCampaign" element={<PlayPointCampaign />} />
        <Route path="/EntryCampaign" element={<EntryCampaign />} />
        <Route path="/AnalyticsCampaign" element={<AnalyticsCampaign />} />
        <Route path="/candidats" element={<Candidats />} />
        <Route path="/elections" element={<Elections />} />
        <Route path="/votants" element={<Votants />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </div>
  );
}

export default App;