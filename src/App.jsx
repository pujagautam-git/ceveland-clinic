import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Home from './Pages/Home/Home';
import Provider from './Pages/Provider/Provider';
import PatientPage from './Pages/Patient/Patient';
import HelpPage from './Pages/Help/Help';
import HealthLibrary from './Pages/Healthlibrary/Healthlibrary';
import ProviderPage from './Components/Providerpage/Providerpage';
import './App.css'
import SearchPage from './Pages/Searchpage/Searchpage';

const App = () => {
 
return (
 <BrowserRouter>
       <div className="app-container">
         <Navbar /> 
         
          {/* ✅ Place ScrollToTop inside Router context */}
  

        <main className="main-content">
          {/* <AdvertisementBanner/> */}
          <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/provider" element={<Provider />} />
         <Route path="/healthlibrary" element={<HealthLibrary />} />
  <Route path="/patient" element={<PatientPage />} />
  <Route path="/help" element={<HelpPage />} />
  <Route path="/search" element={<SearchPage />} />
  <Route path="/providers" element={<ProviderPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
