import frame from "./scenes.module.css";
import { geist, geistMono } from "./fonts";
import s from "./PrepScene.module.css";

// Styled like the SlatePrep app. Sample answers and topic names are generic.
const HEADLINE = ["Prepare", "smarter", "from", "structured", "documents."];

const TOPICS = [
  { name: "Topic C", tag: "focus", level: s.weak },
  { name: "Topic A", tag: "review", level: s.mid },
  { name: "Topic B", tag: "strong", level: s.strong },
];

export default function PrepScene() {
  return (
    <div className={`${s.bg} ${geist.className}`}>
      <div className={`${s.mesh} ${s.blue}`} />
      <div className={`${s.mesh} ${s.green}`} />
      <div className={`${s.mesh} ${s.yellow}`} />
      <div className={s.grid} />

      <div className={frame.stage}>
        <div className={`${s.eyebrow} ${geistMono.className}`}>ADAPTIVE PREP SYSTEM</div>
        <div className={s.headline}>
          {HEADLINE.map((word, i) => (
            <span key={word} className={s.word} style={{ animationDelay: `${(i * 0.09).toFixed(2)}s` }}>{word}</span>
          ))}
        </div>

        <div className={`${s.card} ${s.quiz}`}>
          <div className={`${s.label} ${geistMono.className}`}>QUESTION 3 OF 5</div>
          <div className={s.track}><div className={s.progress} /></div>
          <div className={s.question}>What does this section of the document describe?</div>
          {["A", "B", "C"].map((key, i) => (
            <div
              key={key}
              className={key === "B" ? `${s.option} ${s.correct}` : `${s.option} ${s.enter}`}
              style={key === "B" ? undefined : { animationDelay: `${0.5 + i * 0.15}s` }}
            >
              <span className={s.key}>{key}</span>Sample answer {key}
            </div>
          ))}
        </div>

        <div className={`${s.card} ${s.topics}`}>
          <div className={`${s.label} ${geistMono.className}`}>WEAK TOPICS</div>
          {TOPICS.map((topic, i) => (
            <div key={topic.name} className={`${s.topic} ${topic.level}`}>
              <div className={s.topicHead}>
                <span>{topic.name}</span>
                <span className={s.tag}>{topic.tag}</span>
              </div>
              <div className={s.track}><div className={s.bar} style={{ animationDelay: `${(i * 0.2).toFixed(1)}s` }} /></div>
            </div>
          ))}
        </div>

        <div className={s.next}>Next session<br />adapts to Topic C</div>
      </div>
    </div>
  );
}
