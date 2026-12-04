import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/context/AuthContext'
import { CategoryProvider } from '@/context/CategoryContext'
import { JobProvider } from '@/context/JobContext'
import { SavedJobProvider } from '@/context/SavedJobContext'
import { ApplicationProvider } from '@/context/ApplicationContext'
import { CompanyProvider } from '@/context/CompanyContext'
import App from './App.jsx'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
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
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
)