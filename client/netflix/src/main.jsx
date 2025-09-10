import { StrictMode, useTransition } from 'react'
import { createRoot } from 'react-dom/client'
import {useRef, useState,useEffect } from 'react'
import { BrowserRouter,Routes,Route, Link } from 'react-router-dom'
import './main.css'
import Header from './assets/components/common/header.jsx';
import MainContent from './assets/components/common/mainContent.jsx';
const root = document.getElementById('root');


createRoot(root).render(
  <BrowserRouter>
    <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/dashboard" element={<h1>Dash</h1>} />
    </Routes>

  </BrowserRouter>
)