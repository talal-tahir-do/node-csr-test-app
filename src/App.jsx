import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="card">
        <h1>Cloudways CSR Test App</h1>
        <p className="subtitle">Client-Side Rendered &middot; Vite + React</p>

        <div className="counter-section">
          <button onClick={() => setCount((c) => c + 1)}>
            Count: {count}
          </button>
        </div>

        <div className="info">
          <h2>Build Info</h2>
          <ul>
            <li><strong>Render Mode:</strong> CSR (Static Build)</li>
            <li><strong>Framework:</strong> React 18</li>
            <li><strong>Bundler:</strong> Vite 5</li>
            <li><strong>Output Directory:</strong> <code>dist/</code></li>
          </ul>
        </div>

        <p className="footer-note">
          Built at: {new Date().toISOString()}
        </p>
      </div>
    </div>
  );
}
