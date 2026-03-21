import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/layout'
import { ApiProvider } from './context/ApiContext'
import { Dashboard } from './pages/Dashboard'
import { Patients } from './pages/Patients'
import { PatientDetail } from './pages/PatientDetail'
import { ActionDetail } from './pages/ActionDetail'
import { MedicalFiles } from './pages/MedicalFiles'
import { Procedures } from './pages/Procedures'
import './App.css'

function App() {
  return (
    <ApiProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/patients/:patientId" element={<PatientDetail />} />
            <Route path="/patients/:patientId/actions/:actionId" element={<ActionDetail />} />
            <Route path="/medical-files" element={<MedicalFiles />} />
            <Route path="/procedures" element={<Procedures />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ApiProvider>
  )
}

export default App
