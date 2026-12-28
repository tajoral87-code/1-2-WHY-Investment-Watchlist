import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import AuthProvider from './context/AuthContext'
import ThemeProvider from './context/ThemeContext'

import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

import HomePage from './pages/HomePage'
import StockListPage from './pages/StockListPage'
import StockDetailPage from './pages/StockDetailPage'
import StockCreatePage from './pages/StockCreatePage'
import StockEditPage from './pages/StockEditPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import NotFoundPage from './pages/NotFoundPage'

import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              <Route element={<ProtectedRoute />}>
                <Route
                  path="/stocks"
                  element={<StockListPage />}
                />

                <Route
                  path="/stocks/new"
                  element={<StockCreatePage />}
                />

                <Route
                  path="/stocks/:id"
                  element={<StockDetailPage />}
                />

                <Route
                  path="/stocks/:id/edit"
                  element={<StockEditPage />}
                />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}