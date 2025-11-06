"use client";

import { useMemo, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { TestGenerator } from '../components/TestGenerator';
import { ConfigGenerator } from '../components/ConfigGenerator';
import { Snippets } from '../components/Snippets';

export default function Page() {
  const [generated, setGenerated] = useState<string>("");

  const hasOutput = useMemo(() => generated.trim().length > 0, [generated]);

  return (
    <div className="grid">
      <section className="panel">
        <h2>1) Generate a basic test</h2>
        <p className="muted">Describe steps, we output a ready-to-run test.</p>
        <TestGenerator onGenerate={setGenerated} />
      </section>

      <section className="panel">
        <h2>2) Playwright config generator</h2>
        <p className="muted">Create a sensible playwright.config.ts with one click.</p>
        <ConfigGenerator />
      </section>

      <section className="panel">
        <h2>3) Assertion & locator snippets</h2>
        <p className="muted">Copy-paste common matchers and locator patterns.</p>
        <Snippets />
      </section>

      <section className="panel output">
        <h2>Output</h2>
        {!hasOutput && <p className="muted">Your generated test will appear here.</p>}
        {hasOutput && <CodeBlock code={generated} language="ts" />}
      </section>
    </div>
  );
}
