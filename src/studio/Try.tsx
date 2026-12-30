import { useRef, useState, useEffect } from "react";
type Recognition = {
  lang: string;
  start: () => void;
  abort: () => void;
  onresult: (e: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
  onerror: () => void;
  onend: () => void;
};
type Engine = new () => Recognition;
function Speech() {
  const browser = window as Window & {
    SpeechRecognition?: Engine;
    webkitSpeechRecognition?: Engine;
  };
  const Engine = browser.SpeechRecognition || browser.webkitSpeechRecognition;
  const active = useRef<Recognition>();
  const [lang, select] = useState("en-IN");
  const [listening, set] = useState(false);
  const [text, show] = useState("");
  useEffect(
    () => () => {
      active.current?.abort();
    },
    [],
  );
  function listen() {
    if (!Engine) return;
    if (active.current) {
      active.current.abort();
      return;
    }
    const r = new Engine();
    active.current = r;
    r.lang = lang;
    r.onresult = (e) => show(e.results[0][0].transcript);
    r.onerror = () =>
      show(
        "No transcript. Check microphone access, browser support and connection, then retry.",
      );
    r.onend = () => {
      active.current = undefined;
      set(false);
    };
    try {
      show("");
      set(true);
      r.start();
    } catch {
      r.onerror();
      r.onend();
    }
  }
  return (
    <div className="sandbox">
      <b>Browser transcription</b>
      {Engine ? (
        <>
          <p>
            Your browser may send speech to its recognition provider. Use a
            short, non-sensitive phrase.
          </p>
          <select
            aria-label="Language"
            disabled={listening}
            value={lang}
            onChange={(e) => select(e.target.value)}
          >
            <option value="en-IN">English</option>
            <option value="hi-IN">Hindi</option>
            <option value="mr-IN">Marathi</option>
          </select>
          <button onClick={listen}>
            {listening ? "Stop" : "Start microphone"}
          </button>
          <output>{text}</output>
        </>
      ) : (
        <p>Speech recognition is unavailable here. Try Chrome or Edge.</p>
      )}
    </div>
  );
}
function City({ initial }: { initial: string }) {
  const [issue, choose] = useState(initial);
  const [stage, advance] = useState(0);
  return (
    <div className="sandbox">
      <b>Try a sample report</b>
      <p>Local simulation only. Nothing is sent to the city.</p>
      <select
        aria-label="Issue"
        value={issue}
        disabled={stage > 0}
        onChange={(e) => choose(e.target.value)}
      >
        {["Pothole", "Garbage", "Streetlight"].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <button onClick={() => advance((stage + 1) % 4)}>
        {
          ["Submit example", "Assign worker", "Mark resolved", "Start over"][
            stage
          ]
        }
      </button>
      <output>
        {issue} ·{" "}
        {["Draft", "Reported", "Assigned to field worker", "Resolved"][stage]}
      </output>
    </div>
  );
}
export default function Try({
  repo,
  initial,
}: {
  repo: string;
  initial: string;
}) {
  return repo === "CITY" ? (
    <City initial={initial} />
  ) : repo === "Speech-To-Text" ? (
    <Speech />
  ) : null;
}
