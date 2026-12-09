import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import HomePage from './pages/HomePage.js';
import AboutPage from './pages/AboutPage.js';
import TaskPage from './pages/TaskPage.js';
import LoginPage from './pages/LoginPage.js';
import RegisterPage from './pages/RegisterPage.js';
import NotFoundPage from './pages/NotFoundPage.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="tasks/:id" element={<TaskPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}