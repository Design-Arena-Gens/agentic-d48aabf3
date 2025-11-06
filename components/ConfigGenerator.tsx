"use client";

import { useMemo, useState } from 'react';
import { CodeBlock } from './CodeBlock';

export function ConfigGenerator() {
  const [baseURL, setBaseURL] = useState('http://localhost:3000');
  const [retries, setRetries] = useState(1);
  const [reporter, setReporter] = useState<'list' | 'html' | 'dot' | 'line'>('html');

  const code = useMemo(() => {
    return `import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 30_000,
  retries: ${retries},
  reporter: '${reporter}',
  use: {
    baseURL: '${baseURL}',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
`;
  }, [baseURL, retries, reporter]);

  return (
    <div>
      <div className="row">
        <input className="input" value={baseURL} onChange={e => setBaseURL(e.target.value)} placeholder="baseURL" />
        <select className="input" value={reporter} onChange={e => setReporter(e.target.value as any)}>
          <option value="html">html</option>
          <option value="list">list</option>
          <option value="dot">dot</option>
          <option value="line">line</option>
        </select>
        <input className="input" type="number" min={0} max={5} value={retries} onChange={e => setRetries(Number(e.target.value))} />
      </div>
      <div style={{ height: 8 }} />
      <CodeBlock code={code} />
    </div>
  );
}
