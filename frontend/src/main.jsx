import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/context/AuthContext'
import { CategoryProvider } from '@/context/CategoryContext'
import { JobProvider } from '@/context/JobContext'
import { SavedJobProvider } from '@/context/SavedJobContext'
import { ApplicationProvider } from '@/context/ApplicationContext'
import { CompanyProvider } from '@/context/CompanyContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CategoryProvider>
          <JobProvider>
            <SavedJobProvider>
              <ApplicationProvider>
                <CompanyProvider>
                  <App />
                  <Toaster
                    position="top-right"
                    toastOptions={{
                      duration: 3500,
                      style: {
                        background: '#1e293b',
                        color: '#f8fafc',
                        fontSize: '13px',
                        borderRadius: '10px',
                      },
                    }}
                  />
                </CompanyProvider>
              </ApplicationProvider>
            </SavedJobProvider>
          </JobProvider>
        </CategoryProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
