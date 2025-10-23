
import {Route, Routes, BrowserRouter, Navigate, Router } from 'react-router-dom'
import LoginPage from './Pages/LoginPage'
import UnauthorisePage from './Pages/UnauthorisePage'
import ProtectedRoute from './Context/ProtectedRoute'
import AdminPage from './Pages/AdminPage'

function App() {
  return (

    <Router>
      <Routes>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/user' element={<UnauthorisePage />} />

        {/** Protected Routes */}
        <Route path='/admin' element={<ProtectedRoute role={['admin']}>
          <AdminPage />
        </ProtectedRoute>} />
        <Route path='*' element={<Navigate to='/login' replace />} />
      </Routes>
    </Router>
  )
}

export default App
