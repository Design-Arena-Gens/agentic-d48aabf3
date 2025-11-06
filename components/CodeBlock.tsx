"use client";

import { useState } from 'react';

export function CodeBlock({ code, language = 'ts' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <div className="copy">
        <span className="badge"><strong>Code</strong> ? {language}</span>
        <button className="secondary" onClick={onCopy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <div className="code">
        <pre>
{code}
        </pre>
      </div>
    </div>
  );
}
