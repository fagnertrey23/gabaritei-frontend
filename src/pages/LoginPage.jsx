import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, senha);
  };

  return (
    <div className="auth-page">
      <Toaster position="top-right" />
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Gabaritei</h1>
            <p>Entre na sua conta para continuar estudando</p>
          </div>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="seu@email.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="senha">Senha</label>
              <input
                type="password"
                id="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" /> Lembrar-me
              </label>
              <Link to="/esqueci-senha" className="forgot-link">Esqueci minha senha</Link>
            </div>
            <button type="submit" className="btn-submit">Entrar</button>
          </form>
          <div className="auth-footer">
            Não tem uma conta? <Link to="/registrar">Crie uma grátis</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;