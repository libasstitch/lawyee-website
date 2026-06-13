import { Routes, Route } from "react-router-dom";

import './App.css'
import Topbar from '../src/components/pages/Topbar/Topbar';
import Navbar from '../src/components/pages/Navbar/Navbar';
import Dashboard from './components/pages/Dashboard/Dashboard';
import Slider from '../src/components/pages/Slider/Slider';
import ImportExport from '../src/components/pages/ImportExport/ImportExport';
import Certificates from '../src/components/pages/Certificates/Certificates';
import Clients from '../src/components/pages/Clients/Clients';
import ContactUs from '../src/components/pages/ContactUs/ContactUs';
import Login from '../src/components/pages/Login/Login';
import Footer from '../src/components/pages/Footer/Footer';

function HomePage() {
  

  return (
    <>
      <Topbar/>
      <Navbar/>
      <Slider/>
      <ImportExport/>
      <Certificates/>
      <Clients/>
      <ContactUs/>
      <Footer/>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}
export default App


