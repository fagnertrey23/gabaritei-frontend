import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';
import toast from 'react-hot-toast';
import './PerfilPage.css';

// Extrai o nome do usuário: tudo que está antes do @ do email
const extrairNome = (email) => {
  if (!email) return 'Usuário';
  const parteAntesArroba = email.split('@')[0];
  return parteAntesArroba.charAt(0).toUpperCase() + parteAntesArroba.slice(1);
};

const PerfilPage = () => {
  const { token, user, logout } = useContext(AuthContext);
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  const nomeUsuario = user ? extrairNome(user.email) : 'Usuário';

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    const carregarPerfil = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.auth.verifyToken, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setDadosUsuario(data.user);
        } else {
          toast.error('Sessão expirada. Faça login novamente.');
          logout();
        }
      } catch (error) {
        toast.error('Erro ao carregar perfil.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    carregarPerfil();
  }, [token, logout]);

  if (loading) return (
    <div className="perfil-page">
      <p>Carregando perfil...</p>
    </div>
  );

  const usuario = dadosUsuario || user;

  return (
    <div className="perfil-page">
      <div className="perfil-container">
        <div className="perfil-header">
          <h1>Meu Perfil</h1>
        </div>

        <div className="perfil-card">
          <div className="perfil-avatar">
            <span className="iniciais">{nomeUsuario.charAt(0)}</span>
          </div>

          <div className="perfil-info">
            <p className="perfil-nome">{nomeUsuario}</p>
            <p className="perfil-email">{usuario ? usuario.email : user?.email || '-'}</p>
            <p className="perfil-papel">
              {usuario ? (usuario.role === 'admin' ? 'Administrador' : 'Usuário') : (user?.role === 'admin' ? 'Administrador' : 'Usuário')}
            </p>
            {usuario && (
              <p className="perfil-id">ID: {usuario.id}</p>
            )}
            {usuario && (
              <p className="perfil-data">
                Membro desde: {new Date(usuario.data_criacao || usuario.dataCadastro || Date.now()).toLocaleDateString('pt-BR')}
              </p>
            )}
          </div>

          <div className="perfil-acoes">
            <Link to="/" className="btn-perfil btn-voltar">Voltar às Questões</Link>
            <button onClick={logout} className="btn-perfil btn-sair">Sair da Conta</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfilPage;
