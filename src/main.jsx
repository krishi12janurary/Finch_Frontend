import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "bootstrap-icons/font/bootstrap-icons.css";
import '@fortawesome/fontawesome-free/css/all.min.css';




import React from 'react';
import ReactDOM from "react-dom/client";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Homepage from './Homepage.jsx';


import App from './App.jsx';
import Login from './Login.jsx'
import Wrapper_Login from './Wrapper_Login.jsx';
import Account from './Account.jsx'
import ProtectedRoute from './ProtectedRoute.jsx';
import Welcome from './Welcome.jsx';
import VerifyEmail from './VerifyEmail.jsx';


import AdminRoute from './AdminDashboard.jsx';
import MainPage from './MainPage.jsx';
import UserDashboard from './UserDashboard.jsx';

import InvestmentsReturnCalculator from './InvestmentsReturnCalculator.jsx';

import LiveMarket from './LiveMarket.jsx';
import Dashboard from "./Dashboard";
import Transfer from "./Transfer.jsx";
import TransactionHistory from "./TransactionHistory.jsx";
import Profile from "./Profile.jsx";
import PortfolioAnalysis from './PortfolioAnalysis.jsx';
import KycStatusVerification from'./KycStatusVerification.jsx';
import QrCodeScanner from './QrCodeScanner.jsx';
import FinchLanding from './AppDashboard.jsx';

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}>  
        <Route index element={<FinchLanding />} />
        <Route path='/SignUp' element={<Homepage />} /> 
        <Route path='/Login' element={<Wrapper_Login><Login/></Wrapper_Login>}/>
        <Route path='/AccountCreation' element={ <Account/>}/>
        <Route path='/user/verify_email/:token' element={<VerifyEmail/>} />
        <Route path='/OTPVerification' element={<Welcome/>}/>
        
        
        <Route path='/AccessDashboard' element={<MainPage/>}/>
        <Route path="/scan_to_pay" element={<QrCodeScanner />} />
        <Route path='/AdminDashboard' element={<AdminRoute/>}/>
        <Route path='/KycVerification' element={<KycStatusVerification/>}/>
      </Route>
      <Route path='/user_account_dashboard' element={<UserDashboard/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='dashboard' element={<Dashboard/>}/>
          <Route path='transfer' element={<Transfer/>}/>
          <Route path='transaction' element={<TransactionHistory/>}/>
          <Route path='profile' element={<Profile/>}/>
          <Route path='livemarketupdates' element={<LiveMarket/>}/>
          
          <Route path='SectorInvestment' element={<InvestmentsReturnCalculator/>}/>
          
          
      </Route>
      <Route path='/portfolio_analytics' element={<PortfolioAnalysis/>}/>
      
    </Routes>
  </BrowserRouter>
);


