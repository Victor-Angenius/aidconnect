import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import Home from './components/Home';
import ReportForm from './components/ReportForm';
import VolunteerForm from './components/VolunteerForm';
import DonationForm from './components/DonationForm';
import Missions from './components/Missions';
import './pixel-navbar.css'; // <<< IMPORT STYLE PIXEL BARU

export default function App(){
  const [page, setPage] = React.useState('home'); 

  return (
    <>
      <Navbar className="pixel-navbar shadow-lg">
        <Container>
          <Navbar.Brand className="pixel-brand">AidConnect</Navbar.Brand>
          <Nav className="pixel-nav">
            <Nav.Link className="pixel-link" onClick={()=>setPage('home')}>Home</Nav.Link>
            <Nav.Link className="pixel-link" onClick={()=>setPage('report')}>Lapor Bencana</Nav.Link>
            <Nav.Link className="pixel-link" onClick={()=>setPage('volunteer')}>Daftar Relawan</Nav.Link>
            <Nav.Link className="pixel-link" onClick={()=>setPage('donation')}>Donasi</Nav.Link>
            <Nav.Link className="pixel-link" onClick={()=>setPage('missions')}>Misi</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="py-4">
        {page==='home' && <Home />}
        {page==='report' && <ReportForm />}
        {page==='volunteer' && <VolunteerForm />}
        {page==='donation' && <DonationForm />}
        {page==='missions' && <Missions />}
      </Container>
    </>
  );
}
