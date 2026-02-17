import React, { useMemo, useState } from "react";

const DEFAULT_DOCS_URL = "https://docs.whisperspace.com";
const DOCS_URL =
  (import.meta as any).env?.VITE_WHISPERSPACE_DOCS_URL || DEFAULT_DOCS_URL;

function normalizeDocsUrl(value: string) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return DEFAULT_DOCS_URL;
  return trimmed.replace(/\/+$/, "");
}

export function RulesApp() {
  const [frameKey, setFrameKey] = useState(0);
  const docsUrl = useMemo(() => normalizeDocsUrl(DOCS_URL), []);
  const launchUrl = `${docsUrl}/`;

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        gridTemplateRows: "auto 1fr",
        gap: 10,
        padding: 10,
        boxSizing: "border-box",
      }}
    >
      <header className="ws-card" style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <strong style={{ flex: 1 }}>Whisperspace Rules</strong>
        <button className="ws-button" onClick={() => setFrameKey((prev) => prev + 1)}>
          Reload
        </button>
        <button className="ws-button" onClick={() => window.open(launchUrl, "_blank", "noopener,noreferrer")}> 
          Open
        </button>
      </header>

      <section className="ws-card" style={{ padding: 0, overflow: "hidden" }}>
        <iframe
          key={frameKey}
          title="Whisperspace Docs"
          src={launchUrl}
          style={{ width: "100%", height: "100%", border: 0, background: "transparent" }}
          referrerPolicy="no-referrer"
        />
      </section>
    </div>
  );
}
