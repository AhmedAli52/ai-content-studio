import { useEffect, useState } from 'react';
import { TOOLS } from '../shared/tools.js';
import ToolPanel from './ToolPanel.jsx';

const HISTORY_KEY = 'cs_history';
const loadHistory = () => {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; }
};

export default function App() {
  const [page, setPage] = useState('writer');
  const [history, setHistory] = useState(loadHistory);
  // The key lives only in this tab and goes only to Google.
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem('cs_key') || '');
  const [maxTokens, setMaxTokens] = useState(2000);

  useEffect(() => { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); }, [history]);
  useEffect(() => { sessionStorage.setItem('cs_key', apiKey); }, [apiKey]);

  const nav = [...Object.entries(TOOLS).map(([id, t]) => [id, `${t.icon} ${t.label}`]), ['history', '🕘 History']];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo"><div className="logo-mark"><div className="logo-icon">CS</div><div className="logo-text">Content Studio</div></div></div>
        <nav className="nav">
          {nav.map(([id, label]) => (
            <button key={id} className={`nav-item${page === id ? ' active' : ''}`} onClick={() => setPage(id)}>{label}</button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <label className="status-text">Max output tokens: {maxTokens}
            <input type="range" min="500" max="8000" step="500" value={maxTokens} onChange={(e) => setMaxTokens(+e.target.value)} />
          </label>
          <input type="password" aria-label="Gemini API key" placeholder="Your Gemini key (optional)" value={apiKey} onChange={(e) => setApiKey(e.target.value.trim())} />
          <div className="api-status"><span className="status-text">{apiKey ? 'Gemini · your key' : 'Demo mode'}</span></div>
        </div>
      </aside>
      <main className="main">
        <div className="content">
          {/* Panels stay mounted so a running generation survives switching tools. */}
          {Object.keys(TOOLS).map((id) => (
            <div key={id} hidden={page !== id}>
              <ToolPanel tool={id} maxTokens={maxTokens} apiKey={apiKey} onSave={(item) => setHistory((h) => [item, ...h].slice(0, 30))} />
            </div>
          ))}
          {page === 'history' && (
            <div>
              {history.length > 0 && <button className="btn btn-ghost btn-sm" onClick={() => setHistory([])}>Clear all</button>}
              {history.length === 0 && <p className="status-text">No history yet.</p>}
              {history.map((item, i) => (
                <details className="history-item" key={`${item.time}-${i}`}>
                  <summary className="hi-title">{TOOLS[item.tool]?.label}: {item.topic}</summary>
                  <div className="output-box">{item.result}</div>
                  <div className="hi-time">{item.time}</div>
                </details>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
