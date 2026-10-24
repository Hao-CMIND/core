import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './router/index.jsx'
import { SyntaxModeProvider } from './context/SyntaxModeContext.jsx'
import '../../vanilla/coreui/css/coreui.css'
import './App.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SyntaxModeProvider>
      <RouterProvider router={router} />
    </SyntaxModeProvider>
  </StrictMode>
)
