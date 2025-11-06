"use client";

import { useMemo, useState } from 'react';

type Step =
  | { kind: 'goto'; url: string }
  | { kind: 'click'; selector: string }
  | { kind: 'fill'; selector: string; value: string }
  | { kind: 'expect'; selector: string; matcher: 'toBeVisible' | 'toHaveText' | 'toHaveURL'; value?: string };

function parseSteps(input: string): Step[] {
  const lines = input
    .split(/\n|\r/)
    .map(l => l.trim())
    .filter(Boolean);

  const steps: Step[] = [];
  for (const line of lines) {
    const [op, ...rest] = line.split(':');
    const lower = op.toLowerCase();
    if (lower === 'goto') {
      steps.push({ kind: 'goto', url: rest.join(':').trim() });
    } else if (lower === 'click') {
      steps.push({ kind: 'click', selector: rest.join(':').trim() });
    } else if (lower === 'fill') {
      const [sel, ...val] = rest.join(':').split('=>');
      steps.push({ kind: 'fill', selector: sel.trim(), value: val.join('=>').trim() });
    } else if (lower === 'expect') {
      // expect:selector:matcher=>value?
      const [selector, matcherAndValue] = [rest[0], rest.slice(1).join(':')];
      const [matcherRaw, ...maybeVal] = (matcherAndValue || '').split('=>');
      const matcher = (matcherRaw || '').trim();
      const value = maybeVal.join('=>').trim();
      const normalized = (matcher as Step['matcher'])
        .replace(/\(.*\)/, '') as Step['matcher'];
      const m: Step['matcher'] = (['toBeVisible', 'toHaveText', 'toHaveURL'].includes(normalized)
        ? normalized
        : 'toBeVisible') as Step['matcher'];
      steps.push({ kind: 'expect', selector: (selector || '').trim(), matcher: m, value });
    }
  }
  return steps;
}

function emitStep(step: Step): string {
  switch (step.kind) {
    case 'goto':
      return `  await page.goto(${JSON.stringify(step.url)});`;
    case 'click':
      return `  await page.click(${JSON.stringify(step.selector)});`;
    case 'fill':
      return `  await page.fill(${JSON.stringify(step.selector)}, ${JSON.stringify(step.value)});`;
    case 'expect': {
      if (step.matcher === 'toBeVisible') {
        return `  await expect(page.locator(${JSON.stringify(step.selector)})).toBeVisible();`;
      }
      if (step.matcher === 'toHaveText') {
        return `  await expect(page.locator(${JSON.stringify(step.selector)})).toHaveText(${JSON.stringify(step.value ?? '')});`;
      }
      if (step.matcher === 'toHaveURL') {
        return `  await expect(page).toHaveURL(${JSON.stringify(step.value ?? '')});`;
      }
      return `  // unsupported expect matcher`;
    }
  }
}

function buildTest(name: string, baseUrl: string, rawSteps: string): string {
  const steps = parseSteps(rawSteps);
  const body = steps.map(emitStep).join('\n');
  const base = baseUrl.trim();
  const urlPrefix = base ? `  const baseUrl = ${JSON.stringify(base)};\n` : '';
  const normalized = base
    ? steps.map(s => (s.kind === 'goto' ? { ...s, url: base + s.url } : s as Step))
    : steps;
  const bodyWithBase = (base ? normalized : steps).map(emitStep).join('\n');

  return `import { test, expect } from '@playwright/test';

test('${name || 'basic flow'}', async ({ page }) => {
${urlPrefix}${bodyWithBase}
});\n`;
}

export function TestGenerator({ onGenerate }: { onGenerate: (code: string) => void }) {
  const [testName, setTestName] = useState('basic flow');
  const [baseUrl, setBaseUrl] = useState('');
  const [steps, setSteps] = useState(
    ['goto:/', 'click:text=Login', 'fill:#email=>user@example.com', 'fill:#password=>hunter2', 'click:text=Submit', 'expect:main:toBeVisible'].join('\n')
  );

  const code = useMemo(() => buildTest(testName, baseUrl, steps), [testName, baseUrl, steps]);

  return (
    <div>
      <div className="row">
        <input className="input" placeholder="Test name" value={testName} onChange={e => setTestName(e.target.value)} />
        <input className="input" placeholder="Optional base URL (e.g., https://app.example.com)" value={baseUrl} onChange={e => setBaseUrl(e.target.value)} />
      </div>
      <div style={{ height: 8 }} />
      <textarea value={steps} onChange={e => setSteps(e.target.value)} />
      <div className="row" style={{ marginTop: 8 }}>
        <button onClick={() => onGenerate(code)}>Generate test</button>
        <span className="help">Format: goto:/path | click:selector | fill:selector=>value | expect:selector:toBeVisible | expect::toHaveURL=>https://?</span>
      </div>
    </div>
  );
}
