import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.css'
import Header from './assets/components/common/header.jsx'
//import App from './App.jsx'
const root =document.getElementById('root');
const Example=(label) =>{
  alert(label);
}
createRoot(root).render(
  <StrictMode>
    <Header name="Ramu" age="24" fun={Example}/>
  </StrictMode>
)
