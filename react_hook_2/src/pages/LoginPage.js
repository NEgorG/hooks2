import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.js';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);

    try {
      await login({ email, password });
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section>
      <h2>Вход</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Электронная почта</label>
        <input id="email" type="email" value={email}
          onChange={e => setEmail(e.target.value)} required />

        <label htmlFor="password">Пароль</label>
        <input id="password" type="password" value={password}
          onChange={e => setPassword(e.target.value)} required />

        <button disabled={busy}>
          {busy ? 'Входим...' : 'Войти'}
        </button>
      </form>

      {error && <p className="status error">{error}</p>}
      <p>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
    </section>
  );
}