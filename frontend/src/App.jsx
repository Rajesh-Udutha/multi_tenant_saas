import './App.css'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/AuthPages/Register'
import TenantGuard from './routes/tenantGuard'
import TenantRequired from './pages/TenantRequired'
import Login from './pages/AuthPages/Login'
import ForgotPassword from './pages/AuthPages/ForgotPassword'
import ChangePassword from './pages/AuthPages/ResetPassword'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './layout/AppLayout'
import Company from './pages/companies/Company'
import CompanyDetails from './pages/companies/CompanyDetails'

function App() {

  return (
    <>
      <BrowserRouter>

        <Routes>
            <Route
            path="/tenant-required"
            element={<TenantRequired />}
          />
          <Route path="/register" element={<Register />} />
          {["/", "/index", "/home"].map((path) => (
            <Route key={path} path={path} element={<Home />} />
          ))}
          <Route element={<TenantGuard />}>

          <Route element={<ProtectedRoute/>}>
              <Route path="/" element={<AppLayout />}>
              <Route path="/companies" element={<Company />} />  
              <Route path="/company/:id" element={<CompanyDetails />} />
              </Route>
            </Route>
            <Route path="/login" element={<Login />} />
             <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ChangePassword />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
