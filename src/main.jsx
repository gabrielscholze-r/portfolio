import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'devicon/devicon.min.css'
import 'react-toastify/ReactToastify.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/Theme.jsx';
import { LanguageProvider } from './context/Language.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
