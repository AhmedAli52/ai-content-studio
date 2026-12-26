import { useEffect, useRef, useState } from 'react';
import { TOOLS } from '../shared/tools.js';
import { generate } from './api.js';

const defaults = (tool) => Object.fromEntries(TOOLS[tool].fields.map((f) => [f.name, f.options?.[0] ?? '']));

function Field({ field, value, onChange }) {
  return (
    <div className="field">
      <div className="label">{field.label}</div>
      {field.type === 'chips' ? (
        <div className="chip-group">
          {field.options.map((option) => (
            <button type="button" key={option} className={`chip${option === value ? ' active' : ''}`} onClick={() => onChange(option)}>{option}</button>
          ))}
        </div>
      ) : field.type === 'textarea' ? (
        <textarea rows={field.rows} placeholder={field.placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type="text" placeholder={field.placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

export default function ToolPanel({ tool, maxTokens, apiKey, onSave }) {
  const [values, setValues] = useState(() => defaults(tool));
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const abort = useRef(null);

  useEffect(() => () => abort.current?.abort(), []);

  async function submit(event) {
    event.preventDefault();
    abort.current = new AbortController();
    setBusy(true);
    setError('');
    setOutput('');
    try {
      const result = await generate({ tool, values, maxTokens, apiKey, signal: abort.current.signal, onText: setOutput });
      onSave({ tool, topic: values.topic.slice(0, 100), result, time: new Date().toLocaleString() });
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message);
    }
    setBusy(false);
  }

  return (
    <div className="tool-layout">
      <form className="panel" onSubmit={submit}>
        <div className="panel-header"><div className="panel-icon">{TOOLS[tool].icon}</div><div className="panel-title">{TOOLS[tool].label}</div></div>
        <div className="panel-body">
          {TOOLS[tool].fields.map((field) => (
            <Field key={field.name} field={field} value={values[field.name]} onChange={(v) => setValues((old) => ({ ...old, [field.name]: v }))} />
          ))}
          <button className="btn btn-primary wide" disabled={busy || !values.topic.trim()}>{busy ? 'Generating…' : '✦ Generate'}</button>
        </div>
      </form>
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">Output</div>
          {output && !busy && <button className="btn btn-ghost btn-sm" onClick={() => navigator.clipboard.writeText(output)}>Copy</button>}
        </div>
        <div className="panel-body">
          {busy && <div className="loading-bar" />}
          <div className="output-box">
            {error ? <span className="error">{error}</span> : output || <span className="output-placeholder">Your generated content will appear here…</span>}
            {busy && <span className="cursor" />}
          </div>
        </div>
      </div>
    </div>
  );
}
