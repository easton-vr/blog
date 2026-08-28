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
        <Route path="blog/" element={<h1 style={{ color: "white" }}>en contrucion</h1>} />
        <Route path="blog/pruebas" element={<Calificaciones />} />
        <Route path="blog/formAgregarProducto" element={<FormAgregarProducto />} />
        <Route path="blog/123456" element={<Admin />} />
      </Routes>
    </Layout>

  )
}

export default App
