import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthContext } from './AuthContext';
import { API_ENDPOINTS } from '../config/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Função para verificar o token e carregar o usuário
  const verifyTokenAndLoadUser = useCallback(async () => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      try {
        const response = await fetch(API_ENDPOINTS.auth.verifyToken, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${storedToken}`
          },
        });
        const data = await response.json();
        if (response.ok) {
          setUser(data.user);
        } else {
          // Token invalido ou expirado (401/403): desloga. Erro de servidor (500):
          // so indica que nao conseguiu carregar, nao desloga automaticamente.
          if (response.status === 401 || response.status === 403) {
            console.error("Token invalido ou expirado:", data.erro);
            logout();
          } else {
            console.error("Falha ao verificar token (status " + response.status + "):", data.erro);
            setUser(null);
          }
        }
      } catch (error) {
        console.error("Erro ao verificar token:", error);
        // Erro de rede ou servidor indisponivel: nao desloga, apenas zera o usuario
        setUser(null);
      }
    }
    setLoading(false);
  }, []); // Dependencias vazias para que a funcao nao seja recriada em cada render

  useEffect(() => {
    verifyTokenAndLoadUser();
  }, [verifyTokenAndLoadUser]); // Executa apenas uma vez na montagem do componente

  const handleAuthResponse = (data) => {
    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const login = async (email, senha) => {
    try {
      const response = await fetch(API_ENDPOINTS.auth.login, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.erro || 'Falha no login');
      }
      handleAuthResponse(data);
      toast.success('Login realizado com sucesso!');
      navigate('/');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const registrar = async (email, senha) => {
    try {
      const response = await fetch(API_ENDPOINTS.auth.register, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.erro || 'Falha no registro');
      }
      handleAuthResponse(data);
      toast.success('Conta criada com sucesso! Agora faca o login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login');
    toast('Voce saiu da sua conta.');
  }, [navigate]);

  const value = { token, user, loading, login, logout, registrar };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
