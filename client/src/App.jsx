import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ServicesPackages from './pages/Services & Packages.jsx'
import TransformationsPage from './pages/TransformationsPage.jsx'
import BookDeskAudit from './pages/BookDeskAudit.jsx'
import BookingConfirmed from './pages/BookingConfirmed.jsx'
import BookingFailed from './pages/BookingFailed.jsx'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPackages />} />
        <Route path="/transformations" element={<TransformationsPage />} />
        <Route path="/booking" element={<BookDeskAudit />} />
        <Route path="/booking/confirmed" element={<BookingConfirmed />} />
        <Route path="/booking/failed" element={<BookingFailed />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
