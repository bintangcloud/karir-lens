import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/context/AuthContext'
import { JobFilterProvider } from '@/context/JobFilterContext'
import { SavedJobsProvider } from '@/context/SavedJobsContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <JobFilterProvider>
          <SavedJobsProvider>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: { fontSize: '14px' },
              }}
            />
          </SavedJobsProvider>
        </JobFilterProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
