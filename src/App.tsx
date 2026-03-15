import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [pingResult, setPingResult] = useState<string | null>(null);

  const handlePing = async () => {
    const result = await window.electronAPI.ping();
    setPingResult(result);
  };

  return (
    <div className="app">
      <h1>Electron + React 19</h1>
      <p>Десктоп-приложение на Electron и React.</p>
      <p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Счётчик: {count}
        </button>
      </p>
      <p>
        <button type="button" onClick={handlePing}>
          IPC: ping
        </button>
        {pingResult != null && <span> → {pingResult}</span>}
      </p>
      <p className="hint">
        DevTools открыты — удобно для разработки. Закрой в продакшене в{' '}
        <code>main.ts</code>.
      </p>
    </div>
  );
}

export default App;
