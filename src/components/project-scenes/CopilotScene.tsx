import frame from "./scenes.module.css";
import { sourceSans } from "./fonts";
import s from "./CopilotScene.module.css";

const DOCS = ["platform_design", "gateway", "smo_sim"];

// Plain "N" monogram used as the assistant's avatar.
function Mark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 38 38">
      <circle cx="19" cy="19" r="18" fill="#1a1d27" stroke="#ff4b4b" strokeWidth="1.5" />
      <text x="19" y="25" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">N</text>
    </svg>
  );
}

// One question and the agent's reply. The reply card types itself out.
function Turn({ question, agent, green, lines }: { question: string; agent: string; green?: boolean; lines: number[] }) {
  return (
    <>
      <div className={s.user}>{question}</div>
      <Mark className={s.avatar} />
      <div className={s.typing}><i /><i /><i /></div>
      <div className={s.reply}>
        <span className={green ? `${s.tag} ${s.green}` : s.tag}>{agent}</span>
        {lines.map(width => <div key={width} className={s.line} style={{ width: `${width}%` }} />)}
      </div>
    </>
  );
}

// A 14s loop: the docs agent (RAG) answers, then the debugger agent (MCP).
export default function CopilotScene() {
  return (
    <div className={`${s.bg} ${sourceSans.className}`}>
      <div className={`${s.glow} ${s.glowRed}`} />
      <div className={`${s.glow} ${s.glowBlue}`} />
      <div className={frame.stage}>
        <Mark className={s.logo} />
        <div className={s.title}>NetAI Copilot</div>
        <div className={s.status}>● Connected · Session active</div>
        <div className={s.rule} />

        <div className={`${s.scene} ${s.first}`}>
          <Turn question="How does the RAG pipeline find documents?" agent="Docs agent · RAG" lines={[94, 86, 62]} />
          {DOCS.map((doc, i) => (
            <div key={doc} className={`${s.source} ${s[`source${i}`]}`}>
              <div className={s.sourceTitle}>knowledge base</div>
              <div className={s.sourceName}>{doc}</div>
              <div className={s.stub} />
              <div className={`${s.stub} ${s.short}`} />
            </div>
          ))}
        </div>

        <div className={`${s.scene} ${s.second}`}>
          <Turn question="Why did the worker crash?" agent="Debugger agent · MCP" green lines={[90, 72, 48]} />
          <div className={s.log}>
            <div className={s.command}>mcp &gt; read sample log</div>
            <div>INFO  job started</div>
            <div className={s.error}>ERROR worker process crashed</div>
            <div className={s.result}>Cause found, fix suggested</div>
          </div>
        </div>

        <div className={s.input}>Ask a question about Maveric...</div>
        <div className={s.send}>➤</div>
      </div>
    </div>
  );
}
