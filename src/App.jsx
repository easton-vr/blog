import './App.css'
import ResponsiveAppBar from './components/navbar'
import StarBackground from './components/StarBackground'
import Calificaciones from './components/Calificaciones'
import FormAgregarProducto from './components/formAgregarProducto'
import { useEffect } from 'react'
import { Routes, Route } from "react-router-dom";
import Layout from './components/Layout';
import Admin from './components/Admin';
function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<h1 style={{ color: "white" }}>en contrucion :v</h1>} />
        <Route path="/pruebas" element={<Calificaciones />} />
        <Route path="/formAgregarProducto" element={<FormAgregarProducto />} />
        <Route path="/123456" element={<Admin />} />
      </Routes>
    </Layout>

  )
}

export default App
