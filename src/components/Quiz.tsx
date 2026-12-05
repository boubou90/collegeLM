import { useState, useEffect } from 'react';
// LOT F, phase 4 : pictogrammes de l'interface en icônes SVG au lieu d'emojis.
import Icon from './Icon';

type ShuffledQ = { q: string; a: string[]; c: number; level: string; explanation: string };

function shuffleAll(qs: typeof QUESTIONS): ShuffledQ[] {
  const arr = [...qs];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.map(q => {
    const indexed = q.a.map((text, i) => ({ text, isCorrect: i === q.c }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return { q: q.q, a: indexed.map(x => x.text), c: indexed.findIndex(x => x.isCorrect), level: q.level, explanation: q.explanation };
  });
}

const QUESTIONS = [
  {
    q: "Quel est le rôle d'un routeur dans un réseau informatique ?",
    a: ["Afficher les pages web reçues depuis Internet", "Relier des réseaux et diriger les données", "Sauvegarder les fichiers sur un support distant", "Envoyer les documents vers une imprimante réseau"],
    c: 1,
    level: '5ème',
    explanation: "Un routeur lit l'adresse IP des paquets de données et les envoie vers le bon réseau destinataire. C'est lui qui relie le réseau du collège à Internet.",
  },
  {
    q: "Qu'est-ce qu'un diagramme « Bête à Cornes » en technologie ?",
    a: ["Un schéma qui représente le câblage électrique d'un circuit", "Un plan en 3D modélisant l'architecture d'un objet technique", "Un outil d'analyse fonctionnelle du besoin", "Un diagramme reliant les composants d'un circuit logique"],
    c: 2,
    level: '3ème',
    explanation: "La bête à cornes répond à 3 questions : À qui rend-il service ? Sur quoi agit-il ? Dans quel but ? C'est un outil d'analyse du besoin.",
  },
  {
    q: "Que signifie l'acronyme CAO ?",
    a: ["Calcul Automatique d'Objets", "Conception Assistée par Ordinateur", "Commande d'Accès Ouvert", "Création d'Applications Originales"],
    c: 1,
    level: '5ème',
    explanation: "La CAO (Conception Assistée par Ordinateur) désigne les logiciels de modélisation 3D comme SketchUp ou SolidWorks, utilisés pour concevoir des objets techniques.",
  },
  {
    q: "Dans une chaîne d'énergie, quelle est la fonction qui fournit l'énergie au système ?",
    a: ["Transmettre", "Stocker", "Convertir", "Alimenter"],
    c: 3,
    level: '3ème',
    explanation: "La chaîne d'énergie suit l'ordre : Alimenter → Distribuer → Convertir → Transmettre. La fonction 'Alimenter' est la source d'énergie du système (pile, secteur, panneau solaire…).",
  },
  {
    q: "Quel langage de programmation est principalement enseigné en 4ème ?",
    a: ["JavaScript", "Java", "Python", "C++"],
    c: 2,
    level: '4ème',
    explanation: "Python est utilisé en 4ème car il est lisible et simple à apprendre. Il est idéal pour contrôler des systèmes automatiques et est très utilisé dans la domotique et la robotique.",
  },
];

// LOT 5, phase 4 : couleurs du quiz d'accueil en tokens clair/sombre (src/styles/tokens.css).
// Questions, réponses, explications, score et sauvegarde inchangés.
// Encre de niveau pour le texte du badge (la couleur de base n'est pas lisible en texte).
const LEVEL_INK: Record<string, string> = {
  '5ème': 'var(--c-5eme-ink)',
  '4ème': 'var(--c-4eme-ink)',
  '3ème': 'var(--c-3eme-ink)',
};

const BADGE_COLORS: Record<string, string> = {
  '5ème': '#3B82F6',
  '4ème': '#10B981',
  '3ème': '#F97316',
};

function Stars({ score, total }: { score: number; total: number }) {
  const pct = score / total;
  const filled = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : pct >= 0.2 ? 1 : 0;
  return (
    <div style={{ fontSize: '2rem', display: 'flex', justifyContent: 'center', gap: '0.4rem', color: 'var(--ink)' }}>
      {Array.from({ length: 3 }, (_, i) => (
        <span key={i} style={{ opacity: i < filled ? 1 : 0.2 }}><Icon name="star" /></span>
      ))}
    </div>
  );
}

export default function Quiz() {
  const [questions, setQuestions] = useState<ShuffledQ[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('quiz-best-score');
    if (saved !== null) setBestScore(parseInt(saved));
  }, []);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (QUESTIONS[current].c === idx) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= QUESTIONS.length) {
      setFinished(true);
      setTimeout(() => {
        setScore(s => {
          const newBest = Math.max(bestScore ?? 0, s);
          setBestScore(newBest);
          localStorage.setItem('quiz-best-score', newBest.toString());
          return s;
        });
      }, 0);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setQuestions(shuffleAll(QUESTIONS));
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  const container: React.CSSProperties = {
    // Refonte R1.1 : posé directement dans la carte « Teste tes connaissances » de l'accueil
    // (plus de seconde carte imbriquée ; la carte de l'accueil donne le fond et les marges)
    background: 'transparent',
    border: 0,
    padding: 0,
    maxWidth: '700px',
    margin: '0 auto',
  };
  const primaryBtn: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
    minHeight: 'var(--btn-h)', padding: '0 var(--btn-pad-x)',
    background: 'var(--brand-grad)',
    color: '#ffffff', border: '1px solid transparent', borderRadius: 'var(--radius-pill)',
    fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer',
    boxShadow: '0 10px 22px -10px rgba(67, 56, 202, 0.8)',
  };

  if (!started) {
    return (
      <section style={container}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'grid', placeItems: 'center', width: 72, height: 72, margin: '0 auto 0.75rem', borderRadius: '50%', background: '#EEF2FF', fontSize: '2.25rem', color: '#4338CA' }} aria-hidden="true"><Icon name="bulb" /></div>
          <h2 style={{ color: 'var(--title)', fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Teste tes connaissances !
          </h2>
          <p style={{ color: 'var(--graphite)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
            5 questions pour vérifier ce que tu as retenu en cours de technologie.
          </p>
          {bestScore !== null && (
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <Icon name="trophy" /> Meilleur score : <strong>{bestScore}/{QUESTIONS.length}</strong>
            </p>
          )}
          <button
            onClick={() => { setQuestions(shuffleAll(QUESTIONS)); setStarted(true); }}
            style={{ ...primaryBtn, fontSize: '1rem' }}
          >
            Commencer le quiz →
          </button>
        </div>
      </section>
    );
  }

  if (finished) {
    // Seuils inchangés ; l'emoji de fin de message est remplacé par une icône (affichée après le texte).
    const [msg, msgIcon] = score >= 5 ? ['Parfait ! Tu maîtrises le programme', 'sparkles'] :
                score >= 3 ? ['Très bien ! Relis les parties manquées', 'book'] :
                ['Courage ! Reprends le cours et réessaie', 'sprout'];
    return (
      <section style={container}>
        <div style={{ textAlign: 'center' }}>
          <Stars score={score} total={QUESTIONS.length} />
          <h2 style={{ color: 'var(--title)', fontSize: '2rem', fontWeight: 800, margin: '0.75rem 0 0.25rem' }}>
            {score} / {QUESTIONS.length}
          </h2>
          <p style={{ color: 'var(--graphite)', marginBottom: '0.5rem', lineHeight: 1.6 }}>{msg} <Icon name={msgIcon} /></p>
          {bestScore !== null && bestScore >= score && bestScore > 0 && (
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              <Icon name="trophy" /> Meilleur score : {bestScore}/{QUESTIONS.length}
            </p>
          )}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <button
              onClick={handleReset}
              style={primaryBtn}
            >
              <Icon name="refresh" /> Recommencer
            </button>
            <a
              href="/3eme/revisions/"
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                minHeight: 'var(--btn-h)', padding: '0 var(--btn-pad-x)', background: 'var(--surface)',
                color: 'var(--title)', borderRadius: 'var(--radius-pill)',
                fontSize: '0.95rem', fontWeight: 700, textDecoration: 'none',
                border: '1px solid var(--rule-strong)',
              }}
            >
              <Icon name="book" /> Fiches de révision
            </a>
          </div>
        </div>
      </section>
    );
  }

  const q = questions[current];
  if (!q) return null;
  const progress = (current / QUESTIONS.length) * 100;
  const isCorrect = selected !== null && selected === q.c;

  return (
    <section style={container}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          color: LEVEL_INK[q.level] ?? 'var(--ink)',
          fontSize: '0.8125rem', fontWeight: 800,
        }}>
          <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: '50%', background: BADGE_COLORS[q.level] ?? 'var(--ink)' }} />
          {q.level}
        </span>
        <span style={{ color: 'var(--muted)', fontSize: '0.85rem', fontWeight: 700 }}>
          {current + 1} / {QUESTIONS.length}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ background: 'var(--hover)', height: '8px', borderRadius: 999, marginBottom: '1.5rem', overflow: 'hidden' }}>
        <div style={{
          width: `${progress}%`, height: '100%', borderRadius: 999,
          background: 'var(--brand-grad)', transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Question */}
      <p style={{ color: 'var(--title)', fontSize: '1.125rem', fontWeight: 700, lineHeight: 1.5, marginBottom: '1.5rem' }}>
        {q.q}
      </p>

      {/* Answers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {q.a.map((answer, idx) => {
          let bg = 'var(--surface)';
          let color = 'var(--ink)';
          let border = '1px solid var(--rule)';
          let cursor: React.CSSProperties['cursor'] = 'pointer';

          if (selected !== null) {
            cursor = 'default';
            if (idx === q.c) {
              bg = 'var(--success)'; color = 'var(--paper)'; border = '1px solid var(--success)';
            } else if (idx === selected && selected !== q.c) {
              bg = 'var(--danger)'; color = 'var(--paper)'; border = '1px solid var(--danger)';
            } else {
              bg = 'var(--surface)'; color = 'var(--muted)'; border = '1px solid var(--rule)';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              style={{
                background: bg, color, border, borderRadius: 'var(--radius)',
                padding: '0.85rem 1.1rem', textAlign: 'left',
                fontSize: '0.95rem', fontWeight: 600,
                cursor, transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { if (selected === null) (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--focus)'; }}
              onMouseLeave={e => { if (selected === null) (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--rule)'; }}
            >
              <span style={{
                display: 'inline-block', width: '1.75rem', height: '1.75rem',
                borderRadius: '50%', background: selected !== null ? 'transparent' : '#EEF2FF',
                color: selected !== null && (idx === q.c || idx === selected) ? 'inherit' : '#4338CA',
                textAlign: 'center', lineHeight: '1.75rem', fontSize: '0.8rem',
                fontWeight: 700, marginRight: '0.75rem',
              }}>
                {String.fromCharCode(65 + idx)}
              </span>
              {answer}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {selected !== null && q.explanation && (
        <div style={{
          marginTop: '1rem', padding: '0.85rem 1rem',
          background: 'var(--surface)',
          border: '1px solid var(--rule)',
          borderLeft: `4px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}`,
          borderRadius: 'var(--radius)', fontSize: '0.9rem',
          color: 'var(--ink)', lineHeight: 1.5,
        }}>
          <strong><Icon name={isCorrect ? 'check-circle' : 'x-circle'} /> {isCorrect ? 'Bonne réponse !' : 'Pas tout à fait…'}</strong>
          {' '}{q.explanation}
        </div>
      )}

      {/* Next button */}
      {selected !== null && (
        <div style={{ marginTop: '1rem', textAlign: 'right' }}>
          <button
            onClick={handleNext}
            style={primaryBtn}
          >
            {current + 1 >= QUESTIONS.length ? 'Voir mon score →' : 'Suivant →'}
          </button>
        </div>
      )}
    </section>
  );
}
