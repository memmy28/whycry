import '@fontsource/henny-penny/latin-400.css'
import '@fontsource/pt-serif/400.css'
import '@fontsource/pt-serif/700.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { AuthProvider } from './auth/AuthProvider'
import { AppThemeProvider } from './components/AppThemeProvider'
import { UpdateDialog } from './components/UpdateDialog'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthProvider>
      <UpdateDialog />
    </AppThemeProvider>
  </StrictMode>,
)
