import { useState, useEffect } from 'react';
// LOT F, phase 4 : bouton d'effacement en icône SVG (nom accessible inchangé : « Effacer la recherche »).
import Icon from './Icon';

interface SearchResult {
  title: string;
  url: string;
  description: string;
  level: string;
  type: string;
  keywords: string[];
}

// Index généré au build depuis les données réelles du site (src/pages/search-index.json.ts).
let indexPromise: Promise<SearchResult[]> | null = null;
function loadIndex(): Promise<SearchResult[]> {
  if (!indexPromise) {
    indexPromise = fetch('/search-index.json')
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => {
        indexPromise = null; // nouvel essai possible à la prochaine saisie
        return [];
      });
  }
  return indexPromise;
}

// Recherche insensible à la casse et aux accents (« reseau » trouve « réseau »).
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function search(index: SearchResult[], query: string): SearchResult[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .map((item) => {
      const title = normalize(item.title);
      const rest = normalize([item.description, item.keywords.join(' '), item.level, item.type].join(' '));
      if (!words.every((w) => title.includes(w) || rest.includes(w))) return null;
      const score = words.reduce((acc, w) => acc + (title.includes(w) ? 3 : 0) + (normalize(item.keywords.join(' ')).includes(w) ? 1 : 0), 0);
      return { item, score };
    })
    .filter((x): x is { item: SearchResult; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => x.item);
}

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (query.length > 2) {
      loadIndex().then((index) => {
        if (cancelled) return;
        setResults(search(index, query));
        setIsOpen(true);
      });
    } else {
      setResults([]);
      setIsOpen(false);
    }
    return () => { cancelled = true; };
  }, [query]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setQuery('');
    }
  };

  return (
    <div className="search-container">
      <div className="search-wrapper">
        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Rechercher des cours, séquences..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
          aria-label="Rechercher dans le site"
        />
        {query && (
          <button
            className="search-clear"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
            }}
            aria-label="Effacer la recherche"
          >
            <Icon name="x" />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="search-results">
          {results.map((result, index) => (
            <a
              key={index}
              href={result.url}
              className="search-result-item"
              onClick={() => {
                setIsOpen(false);
                setQuery('');
              }}
            >
              <div className="result-level">{result.level}</div>
              <div className="result-content">
                <h3 className="result-title">{result.type !== 'Page' ? `${result.type} · ` : ''}{result.title}</h3>
                <p className="result-description">{result.description}</p>
              </div>
            </a>
          ))}
        </div>
      )}

      {isOpen && results.length === 0 && query.length > 2 && (
        <div className="search-results">
          <div className="no-results">Aucun résultat trouvé pour "{query}"</div>
        </div>
      )}
    </div>
  );
}
