import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../ThemeContext.js';
import { useOnlineStatus } from '../hooks/useOnlineStatus.js';
import { ThemeToggle } from './ThemeToggle.js';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.js';

export default function Layout() {
  const { theme } = useTheme();
  const online = useOnlineStatus();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

async function handleLogout() {
  try {
    await logout();
    navigate('/login');
  } catch (error) {
    console.error(error);
  }
}

  return (
    <div className={'app' + theme}>
      <div className="card">
        <header className="top">
          <h1>Менеджер задач</h1>
          <ThemeToggle />
        </header>

        <nav className="nav">
          <NavLink to="/" end>Задачи</NavLink>
          <NavLink to="/about">О приложении</NavLink>
        </nav>

        <p className="muted">
          {online ? '🟢 Онлайн' : '🔴 Нет сети'}
        </p>

        <Outlet />
      </div>
    </div>
  );
}
