import { useState, useEffect } from 'react';
// LOT E : présentation commune avec les quiz de séquence (SequenceQuiz.css, lot D, non modifié) + encadré d'explication.
// Questions, mélange, score, sauvegarde (« brevet-quiz-best ») inchangés.
import './SequenceQuiz.css';
import './BrevetQuiz.css';
// LOT F, phase 4 : pictogrammes de l'interface en icônes SVG au lieu d'emojis.
import Icon from './Icon';

type ShuffledQ = { q: string; a: string[]; c: number; explanation: string };

function shuffleAll(qs: typeof BREVET_QUESTIONS): ShuffledQ[] {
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
    return { q: q.q, a: indexed.map(x => x.text), c: indexed.findIndex(x => x.isCorrect), explanation: q.explanation };
  });
}

const BREVET_QUESTIONS = [
  {
    q: "Dans une serre automatisée, le capteur de température est dans la chaîne :",
    a: ["D'énergie — fonction Convertir", "D'information — fonction Acquérir", "D'énergie — fonction Alimenter", "D'information — fonction Agir"],
    c: 1,
    explanation: "Un capteur de température acquiert une information sur l'environnement. Il appartient donc à la chaîne d'information, à la fonction 'Acquérir' (capter les données du milieu).",
  },
  {
    q: "Quelle est la fonction principale d'un logigramme (organigramme) en programmation ?",
    a: ["Représenter le câblage électrique de tous les composants du circuit", "Décrire graphiquement l'enchaînement des instructions d'un programme", "Modéliser en 3D la forme et les cotes d'une pièce mécanique", "Calculer automatiquement la valeur de résistance d'un conducteur"],
    c: 1,
    explanation: "Un logigramme représente graphiquement, sous forme de blocs, l'enchaînement logique des instructions d'un algorithme ou d'un programme. Il est utilisé pour concevoir et communiquer un programme avant de le coder.",
  },
  {
    q: "Dans le système de freinage ABS, quel est le rôle du calculateur électronique ?",
    a: ["Alimenter le circuit hydraulique des freins avec la pression requise", "Traiter les informations des capteurs et commander les actionneurs", "Convertir l'énergie mécanique des roues en énergie électrique utile", "Stocker l'énergie cinétique lors des phases de décélération du véhicule"],
    c: 1,
    explanation: "Le calculateur (ou unité de contrôle) est dans la chaîne d'information : il traite les données des capteurs de vitesse de roue et envoie des ordres aux actionneurs (électrovannes) pour moduler la pression de freinage.",
  },
  {
    q: "Dans l'analyse fonctionnelle, la « Bête à Cornes » permet de :",
    a: ["Lister les matériaux nécessaires à la fabrication", "Identifier les fonctions de service d'un produit", "Calculer le coût de production d'un objet", "Représenter les pièces d'un assemblage"],
    c: 1,
    explanation: "La bête à cornes est un outil d'analyse du besoin. Elle identifie le bénéficiaire (à qui rend-il service ?), le produit (sur quoi agit-il ?) et la finalité (dans quel but ?) pour exprimer les fonctions de service.",
  },
  {
    q: "L'adresse IP 192.168.1.1 avec un masque 255.255.255.0 désigne :",
    a: ["Un serveur web public accessible à tous les internautes du monde", "Un équipement sur un réseau local privé non routable sur Internet", "Un serveur DNS qui traduit les noms de domaine en adresses IP", "Une adresse de format IPv6 codée sur 128 bits au lieu de 32"],
    c: 1,
    explanation: "Les adresses commençant par 192.168.x.x sont des adresses privées (RFC 1918), utilisées uniquement dans les réseaux locaux (LAN). Elles ne sont pas routables sur Internet sans traduction d'adresse (NAT).",
  },
];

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

export default function BrevetQuiz() {
  const [questions, setQuestions] = useState<ShuffledQ[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('brevet-quiz-best');
    if (saved !== null) setBestScore(parseInt(saved));
  }, []);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (questions[current].c === idx) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= BREVET_QUESTIONS.length) {
      setFinished(true);
      setTimeout(() => {
        setScore(s => {
          const newBest = Math.max(bestScore ?? 0, s);
          setBestScore(newBest);
          localStorage.setItem('brevet-quiz-best', newBest.toString());
          return s;
        });
      }, 0);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setQuestions(shuffleAll(BREVET_QUESTIONS));
    setCurrent(0); setSelected(null);
    setScore(0); setFinished(false); setStarted(true);
  };

  // Encre de la 3ème (#C2410C) pour les fonds pleins à texte blanc (5,2:1) ; l'orange de base #F97316 n'offrait que 2,8:1.
  const accentVar = { '--sq-accent': '#C2410C' } as React.CSSProperties;

  if (!started) {
    return (
      <section className="sq sq-intro" data-level="3eme" style={accentVar}>
        <div className="sq-intro-icon" aria-hidden="true"><Icon name="pencil" /></div>
        <div className="sq-intro-body">
          <h2 className="sq-title">
            Quiz type Brevet
          </h2>
          <p className="sq-meta">
            Chaînes d'énergie · Logigrammes · Analyse fonctionnelle · Réseaux
          </p>
          {/* Ligne du meilleur score toujours présente (hauteur réservée), remplie après lecture de
              localStorage : le bouton ne se décale pas (même principe que LOT A1). */}
          <p className="sq-best">
            {bestScore !== null && (
              <><Icon name="trophy" /> Meilleur score : <strong>{bestScore}/{BREVET_QUESTIONS.length}</strong></>
            )}
          </p>
          <button
            className="sq-btn sq-btn-primary"
            onClick={() => { setQuestions(shuffleAll(BREVET_QUESTIONS)); setStarted(true); }}
          >
            Commencer →
          </button>
        </div>
      </section>
    );
  }

  if (finished) {
    // Seuils inchangés ; l'emoji de fin de message est remplacé par une icône (affichée après le texte).
    const [msg, msgIcon] = score >= 5 ? ['Parfait ! Tu es prêt(e) pour le Brevet', 'sparkles'] :
                score >= 3 ? ['Bien joué ! Revois les notions manquantes', 'book'] :
                ['Courage ! Relis tes cours et réessaie', 'sprout'];
    return (
      <section className="sq sq-result" data-level="3eme" style={accentVar}>
        <Stars score={score} total={BREVET_QUESTIONS.length} />
        <h2 className="sq-score">
          {score} / {BREVET_QUESTIONS.length}
        </h2>
        <div className="sq-scorebar" aria-hidden="true">
          <span style={{ width: `${(score / BREVET_QUESTIONS.length) * 100}%` }} />
        </div>
        <p className="sq-msg">{msg} <Icon name={msgIcon} /></p>
        {bestScore !== null && bestScore >= score && bestScore > 0 && (
          <p className="sq-best-final">
            <Icon name="trophy" /> Meilleur score : {bestScore}/{BREVET_QUESTIONS.length}
          </p>
        )}
        <div className="sq-actions">
          <button className="sq-btn sq-btn-primary" onClick={handleReset}>
            <Icon name="refresh" /> Recommencer
          </button>
          <a className="sq-btn sq-btn-secondary" href="/3eme/revisions/">
            <Icon name="book" /> Fiches de révision
          </a>
        </div>
      </section>
    );
  }

  const q = questions[current];
  if (!q) return null;
  const progress = (current / BREVET_QUESTIONS.length) * 100;
  const isCorrect = selected !== null && selected === q.c;

  return (
    <section className="sq sq-run" data-level="3eme" style={accentVar}>
      <div className="sq-head">
        <span className="sq-chip">3ème — Type Brevet</span>
        <span className="sq-count">
          {current + 1} / {BREVET_QUESTIONS.length}
        </span>
      </div>

      <div className="sq-progress" aria-hidden="true">
        <div className="sq-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <p className="sq-question">
        {q.q}
      </p>

      <div className="sq-answers">
        {q.a.map((answer, idx) => {
          let state = '';
          if (selected !== null) {
            state = ' is-locked';
            if (idx === q.c) state += ' is-correct';
            else if (idx === selected) state += ' is-wrong';
            else state += ' is-dim';
          }
          return (
            <button key={idx} className={`sq-answer${state}`} onClick={() => handleAnswer(idx)}>
              <span className="sq-letter">
                {String.fromCharCode(65 + idx)}
              </span>
              {answer}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className={`bq-explain ${isCorrect ? 'is-ok' : 'is-ko'}`}>
          <strong><Icon name={isCorrect ? 'check-circle' : 'x-circle'} /> {isCorrect ? 'Bonne réponse !' : 'Pas tout à fait…'}</strong>
          {' '}{q.explanation}
        </div>
      )}

      {selected !== null && (
        <div className="sq-next">
          <button className="sq-btn sq-btn-primary" onClick={handleNext}>
            {current + 1 >= BREVET_QUESTIONS.length ? 'Voir mon score →' : 'Suivant →'}
          </button>
        </div>
      )}
    </section>
  );
}
