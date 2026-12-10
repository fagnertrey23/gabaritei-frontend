import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const { registrar } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (senha !== confirmarSenha) {
      return; // O toast será mostrado pelo AuthContext
    }
    registrar(email, senha);
  };

  return (
    <div className="auth-page">
      <Toaster position="top-right" />
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Gabaritei</h1>
            <p>Crie sua conta e comece a estudar agora</p>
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
              <label htmlFor="senha">Senha (mín. 6 caracteres)</label>
              <input
                type="password"
                id="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                autoComplete="new-password"
                placeholder="••••••••"
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmarSenha">Confirmar Senha</label>
              <input
                type="password"
                id="confirmarSenha"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                required
                autoComplete="new-password"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="btn-submit">Criar Conta</button>
          </form>
          <div className="auth-footer">
            Já tem uma conta? <Link to="/login">Faça login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;