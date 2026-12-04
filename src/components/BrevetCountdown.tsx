import { useState, useEffect } from 'react';
// LOT F, phase 4 : pictogrammes de l'interface en icônes SVG au lieu d'emojis.
import Icon from './Icon';

const BREVET_DATE = new Date('2026-06-26T08:00:00');

export default function BrevetCountdown() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const diff = BREVET_DATE.getTime() - now.getTime();
      setDays(Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))));
    };
    calculate();
    const timer = setInterval(calculate, 60000);
    return () => clearInterval(timer);
  }, []);

  if (days === null) return null;

  return (
    <div style={{
      // LOT F, phase 3 : encre de la 3ème en couleur unie (plus de dégradé ni d'ombre) — texte blanc 5,2:1
      background: '#C2410C',
      color: 'white',
      padding: '1rem 1.5rem',
      textAlign: 'center',
      borderRadius: '0.75rem',
      marginBottom: '2rem',
    }}>
      <p style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0 }}>
        <Icon name="hourglass" /> Brevet dans{' '}
        <span style={{ fontSize: '1.8rem' }}>
          {days > 0 ? days : "0 — C'est aujourd'hui !"}
        </span>
        {days > 0 ? ' jours' : ''}
      </p>
      <p style={{ fontSize: '0.85rem', marginTop: '0.35rem' }}>
        Commence à réviser maintenant — chaque jour compte !
      </p>
      <a
        href="/3eme/brevet/"
        style={{
          display: 'inline-block',
          marginTop: '0.75rem',
          background: 'white',
          color: '#C2410C', // 5,18:1 sur blanc (#ea580c = 3,55:1)
          padding: '0.4rem 1rem',
          borderRadius: '0.5rem',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: '700',
        }}
      >
        <Icon name="book" /> Accéder aux sujets corrigés →
      </a>
    </div>
  );
}
