import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppProvider } from './config/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
       <AppProvider>   {/* ← global state lives here, outside BrowserRouter */}
      <App />
    </AppProvider>
  </StrictMode>,
)
