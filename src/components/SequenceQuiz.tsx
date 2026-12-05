import { useState, useEffect } from 'react';
import type { Q } from '../data/quizData';
// LOT D : présentation dans une feuille dédiée (classes « sq- »), tokens clair/sombre et couleur du niveau.
// La logique (mélange, score, sauvegarde, clés localStorage) est inchangée.
import './SequenceQuiz.css';
// LOT F, phase 4 : pictogrammes de l'interface en icônes SVG (src/data/icons.ts) au lieu d'emojis.
import Icon from './Icon';

interface Props {
  questions: Q[];
  sequenceTitle: string;
  level: string;
  sequenceNumber: number;
  /** Fin de la phrase de présentation ; par défaut « sur cette séquence » (voir src/data/quizScope.ts). */
  scopeLabel?: string;
  /** Identifiant d'un second quiz de la même séquence (ex. 'quiz-2') : sépare la sauvegarde du meilleur score. */
  quizId?: string;
}

type ShuffledQ = { q: string; a: string[]; c: number };

function shuffleQuestions(questions: Q[]): ShuffledQ[] {
  // Fisher-Yates shuffle on a copy of the array
  const arr = [...questions];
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
    return {
      q: q.q,
      a: indexed.map(x => x.text),
      c: indexed.findIndex(x => x.isCorrect),
    };
  });
}

function Stars({ score, total }: { score: number; total: number }) {
  const pct = score / total;
  const filled = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : pct >= 0.2 ? 1 : 0;
  return (
    <div className="sq-stars">
      {Array.from({ length: 3 }, (_, i) => (
        <span key={i} style={{ opacity: i < filled ? 1 : 0.2 }}><Icon name="star" /></span>
      ))}
    </div>
  );
}

const LEVEL_COLORS: Record<string, string> = {
  // Encre de chaque niveau : texte blanc lisible (6,70 / 5,48 / 5,18:1)
  '5eme': '#1D4ED8',
  '4eme': '#047857',
  '3eme': '#C2410C',
};

const LEVEL_LABELS: Record<string, string> = {
  '5eme': '5ème',
  '4eme': '4ème',
  '3eme': '3ème',
};

export default function SequenceQuiz({ questions, sequenceTitle, level, sequenceNumber, scopeLabel = 'sur cette séquence', quizId }: Props) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  // LOT A1 (CLS) : plus d'état « mounted ». L'écran de lancement est rendu dès le HTML initial
  // (île client:load rendue côté serveur) au lieu d'apparaître au chargement du script et de
  // repousser le contenu situé dessous. Le premier rendu navigateur est identique au rendu serveur
  // (started = false, bestScore = null) ; localStorage n'est lu que dans l'effet ci-dessous.
  const [deck, setDeck] = useState<ShuffledQ[]>([]);

  const storageKey = `quiz-${level}-seq${sequenceNumber}${quizId ? `-${quizId}` : ''}`;
  const accentColor = LEVEL_COLORS[level] ?? '#6366f1';

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    // Un score enregistré quand le quiz comptait plus de questions (ex. 4ème S9 : 20 → 12) est ignoré.
    if (saved !== null && parseInt(saved) <= questions.length) setBestScore(parseInt(saved));
  }, [storageKey, questions.length]);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (deck[current].c === idx) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= deck.length) {
      setFinished(true);
      setTimeout(() => {
        setScore(s => {
          const newBest = Math.max(bestScore ?? 0, s);
          setBestScore(newBest);
          localStorage.setItem(storageKey, newBest.toString());
          return s;
        });
      }, 0);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
    setDeck(shuffleQuestions(questions));
  };

  // Encre du niveau pour les fonds pleins à texte blanc (repère, boutons) ; le reste vient des tokens.
  const accentVar = { '--sq-accent': accentColor } as React.CSSProperties;

  // Intro screen
  if (!started) {
    return (
      <section className="sq sq-intro" data-level={level} style={accentVar}>
        <div className="sq-intro-icon" aria-hidden="true"><Icon name="target" /></div>
        <div className="sq-intro-body">
          <span className="sq-chip">
            {LEVEL_LABELS[level]} — Séquence {sequenceNumber}
          </span>
          <h2 className="sq-title">
            Teste tes connaissances !
          </h2>
          <p className="sq-subject">
            {sequenceTitle}
          </p>
          <p className="sq-meta">
            {questions.length} questions pour vérifier ce que tu as retenu {scopeLabel}.
          </p>
          {/* LOT A1 (CLS) : la ligne du meilleur score est toujours présente avec une hauteur réservée
              (une ligne) ; elle est remplie après lecture de localStorage, sans décaler le bouton.
              À conserver lors de la refonte du lot D. */}
          {/* Lot D : réservation conservée (classe sq-best : min-height 1.6em, voir SequenceQuiz.css). */}
          <p className="sq-best">
            {bestScore !== null && (
              <><Icon name="trophy" /> Meilleur score : <strong>{bestScore}/{questions.length}</strong></>
            )}
          </p>
          <button
            className="sq-btn sq-btn-primary"
            onClick={() => { setDeck(shuffleQuestions(questions)); setStarted(true); }}
          >
            Commencer le quiz →
          </button>
        </div>
      </section>
    );
  }

  // Finished screen
  if (finished) {
    // Seuils inchangés ; l'emoji de fin de message est remplacé par une icône (affichée après le texte).
    const [msg, msgIcon] = score >= Math.round(questions.length * 0.8) ? ['Excellent ! Tu maîtrises bien cette séquence', 'sparkles'] :
                score >= Math.round(questions.length * 0.6) ? ['Bien joué ! Continue comme ça', 'thumb-up'] :
                score >= Math.round(questions.length * 0.4) ? ['Pas mal, encore un peu de révisions', 'book-open'] :
                ['Courage ! Retourne voir tes cours', 'sprout'];
    return (
      <section className="sq sq-result" data-level={level} style={accentVar}>
        <Stars score={score} total={questions.length} />
        <h2 className="sq-score">
          {score} / {questions.length}
        </h2>
        {/* Barre de score (décorative : le score est écrit juste au-dessus) */}
        <div className="sq-scorebar" aria-hidden="true">
          <span style={{ width: `${(score / questions.length) * 100}%` }} />
        </div>
        <p className="sq-msg">{msg} <Icon name={msgIcon} /></p>
        {bestScore !== null && bestScore >= score && bestScore > 0 && (
          <p className="sq-best-final">
            <Icon name="trophy" /> Meilleur score : {bestScore}/{questions.length}
          </p>
        )}
        <div className="sq-actions">
          <button className="sq-btn sq-btn-primary" onClick={handleReset}>
            <Icon name="refresh" /> Recommencer
          </button>
          <a className="sq-btn sq-btn-secondary" href={`/${level}/sequence-${sequenceNumber}/`}>
            ← Retour à la séquence
          </a>
        </div>
      </section>
    );
  }

  if (deck.length === 0) return null;
  const q = deck[current];
  const progress = (current / deck.length) * 100;

  return (
    <section className="sq sq-run" data-level={level} style={accentVar}>
      {/* Header */}
      <div className="sq-head">
        <span className="sq-chip">
          {LEVEL_LABELS[level]} — Séq. {sequenceNumber}
        </span>
        <span className="sq-count">
          {current + 1} / {deck.length}
        </span>
      </div>

      {/* Progress bar (décorative : la position est écrite ci-dessus) */}
      <div className="sq-progress" aria-hidden="true">
        <div className="sq-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Question */}
      <p className="sq-question">
        {q.q}
      </p>

      {/* Answers */}
      <div className="sq-answers">
        {q.a.map((answer, idx) => {
          let state = '';
          if (selected !== null) {
            state = ' is-locked';
            if (idx === q.c) state += ' is-correct';
            else if (idx === selected && selected !== q.c) state += ' is-wrong';
            else state += ' is-dim';
          }

          return (
            <button
              key={idx}
              className={`sq-answer${state}`}
              onClick={() => handleAnswer(idx)}
            >
              <span className="sq-letter">
                {String.fromCharCode(65 + idx)}
              </span>
              {answer}
            </button>
          );
        })}
      </div>

      {/* Next button */}
      {selected !== null && (
        <div className="sq-next">
          <button className="sq-btn sq-btn-primary" onClick={handleNext}>
            {current + 1 >= deck.length ? 'Voir mon score →' : 'Suivant →'}
          </button>
        </div>
      )}
    </section>
  );
}
