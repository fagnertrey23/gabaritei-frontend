import { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config/api';

function StreakBar() {
  const { token } = useContext(AuthContext);
  const [streakData, setStreakData] = useState({
    streak: 0,
    questoes_hoje: 0,
    meta_diaria: 20
  });
  const location = useLocation();

  useEffect(() => {
    if (token) {
      fetchStreakData();
    }
  }, [token, location]);

  const fetchStreakData = async () => {
    try {
      const res = await fetch(`${API_URL}/api/usuario/streak`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setStreakData(data);
      }
    } catch (err) {
      console.error('Erro ao buscar dados de streak:', err);
    }
  };

  if (!token) {
    return null;
  }

  const progresso = streakData.meta_diaria > 0 ? (streakData.questoes_hoje / streakData.meta_diaria) * 100 : 0;
  const isComplete = streakData.questoes_hoje >= streakData.meta_diaria;

  return (
    <div className="streak-bar">
      <div className="streak-item" title={`${streakData.streak} dias de ofensiva!`}>
        <span className="streak-icon" aria-hidden="true">🔥</span>
        <span className="streak-count">{streakData.streak}</span>
        <span className="streak-label">dias</span>
      </div>
      <div className="streak-divider" aria-hidden="true"></div>
      <div className="daily-goal-item" title={`Meta diária: ${streakData.questoes_hoje} de ${streakData.meta_diaria} questões`}>
        <span className="daily-goal-text">
          <span className="daily-current">{streakData.questoes_hoje}</span>
          <span className="daily-separator"> / </span>
          <span className="daily-target">{streakData.meta_diaria}</span>
        </span>
        <div className="progress-bar-container">
          <div
            className={`progress-bar ${isComplete ? 'complete' : ''}`}
            style={{ width: `${Math.min(progresso, 100)}%` }}
            role="progressbar"
            aria-valuenow={Math.min(progresso, 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progresso da meta diária: ${Math.round(progresso)}%`}
          ></div>
        </div>
        {isComplete && (
          <span className="daily-complete" aria-hidden="true">✓</span>
        )}
      </div>
    </div>
  );
}

export default StreakBar;