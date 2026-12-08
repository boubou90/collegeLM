import { useState, useEffect } from 'react';
// LOT F, phase 4 : pictogrammes de l'interface en icônes SVG au lieu d'emojis.
import Icon from './Icon';

// Session 2027 du DNB, épreuves écrites communes : jeudi 24, vendredi 25 et lundi 28 juin 2027
// (BO spécial n° 2 de 2026, note MENE2622686N). À mettre à jour chaque année avec le nouveau calendrier officiel.
const SESSION = 2027;
const PREMIER_JOUR = { y: 2027, m: 6, d: 24 }; // première épreuve écrite
const DERNIER_JOUR = { y: 2027, m: 6, d: 28 }; // dernière épreuve écrite commune

type Etat = { phase: 'avant'; jours: number } | { phase: 'pendant' } | { phase: 'apres' };

const JOUR_MS = 24 * 60 * 60 * 1000;
const numeroJour = ({ y, m, d }: { y: number; m: number; d: number }) => Date.UTC(y, m - 1, d) / JOUR_MS;

// Date du jour à Paris, quel que soit le fuseau de l'appareil : on compte des jours de calendrier,
// pas des tranches de 24 h, ce qui évite les décalages autour de minuit et des changements d'heure.
function aujourdhuiAParis() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const v = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: v('year'), m: v('month'), d: v('day') };
}

function calculerEtat(): Etat {
  const auj = numeroJour(aujourdhuiAParis());
  if (auj < numeroJour(PREMIER_JOUR)) return { phase: 'avant', jours: numeroJour(PREMIER_JOUR) - auj };
  if (auj <= numeroJour(DERNIER_JOUR)) return { phase: 'pendant' };
  return { phase: 'apres' };
}

export default function BrevetCountdown() {
  const [etat, setEtat] = useState<Etat | null>(null);

  useEffect(() => {
    const calculate = () => setEtat(calculerEtat());
    calculate();
    const timer = setInterval(calculate, 60000);
    return () => clearInterval(timer);
  }, []);

  if (etat === null) return null;

  const titre =
    etat.phase === 'avant' ? (
      <>
        <Icon name="hourglass" /> Brevet dans{' '}
        <span style={{ fontSize: '1.8rem' }}>{etat.jours}</span>
        {etat.jours > 1 ? ' jours' : ' jour'}
      </>
    ) : etat.phase === 'pendant' ? (
      <><Icon name="hourglass" /> Brevet {SESSION} : c'est en ce moment !</>
    ) : (
      <><Icon name="hourglass" /> La session {SESSION} du Brevet est terminée</>
    );

  const sousTitre =
    etat.phase === 'avant' ? 'Commence à réviser maintenant — chaque jour compte !'
    : etat.phase === 'pendant' ? 'Bon courage pour tes épreuves !'
    : 'Les sujets corrigés restent disponibles pour t’entraîner.';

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
        {titre}
      </p>
      <p style={{ fontSize: '0.85rem', marginTop: '0.35rem' }}>
        {sousTitre}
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
