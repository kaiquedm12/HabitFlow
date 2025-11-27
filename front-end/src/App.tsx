import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { HabitProvider } from './contexts/HabitContext';
import { ToastProvider } from './contexts/ToastContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Habits } from './pages/Habits';
import { HabitForm } from './pages/HabitForm';
import { HabitDetail } from './pages/HabitDetail';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <HabitProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <Dashboard />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/habits"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <Habits />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/habits/new"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <HabitForm />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/habits/:id"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <HabitDetail />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/habits/:id/edit"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <HabitForm />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </HabitProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
