import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppWrapper } from './components/common/PageMeta.jsx'
import { AuthProvider } from './context/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppWrapper>
      <AuthProvider>
    <App />
    </AuthProvider>
    </AppWrapper>
  </StrictMode>,
)
