import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.js';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);

    try {
      await register({ name, email, password });
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section>
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Имя</label>
        <input id="name" value={name}
          onChange={e => setName(e.target.value)} required minLength={2} />

        <label htmlFor="email">Электронная почта</label>
        <input id="email" type="email" value={email}
          onChange={e => setEmail(e.target.value)} required />

        <label htmlFor="password">Пароль (не менее 8 символов)</label>
        <input id="password" type="password" value={password}
          onChange={e => setPassword(e.target.value)}
          required minLength={8} />

        <button disabled={busy}>
          {busy ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
        </button>
      </form>

      {error && <p className="status error">{error}</p>}
      <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
    </section>
  );
}