import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import SoilInfo from './components/SoilInfo';
import ExpertTipsForm from './components/ExpertTipsForm';
import BuyerPage from './components/BuyerPage';
import Purchase from './components/Purchase';
import UserRegister from "./components/UserRegister";
import UserLogin from "./components/UserLogin";
import UserProfile from "./components/UserProfile";


function App() {
  return ( 
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <HomeSection />
            <SoilInfo />
            <ExpertTipsForm />
          </>
        } />
                <Route path="/register" element={<UserRegister />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/buyer" element={<BuyerPage />} />
        <Route path="/purchase" element={<Purchase />} />
      </Routes>
    </Router>
  );
}

export default App;
